begin;
create schema stroiprice_private;
revoke all on schema stroiprice_private from public, anon, authenticated;

create table stroiprice_private.sellers (
  id uuid primary key references auth.users(id) on delete cascade
);
create table stroiprice_private.catalog (
  singleton boolean primary key default true check (singleton),
  items jsonb,
  phone text
);
create table stroiprice_private.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_token uuid not null unique default gen_random_uuid(),
  expires_at timestamptz not null default now() + interval '30 days',
  details jsonb not null
);
alter table stroiprice_private.sellers enable row level security;
alter table stroiprice_private.catalog enable row level security;
alter table stroiprice_private.orders enable row level security;

create function public.stroiprice_is_seller() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select from stroiprice_private.sellers where id = auth.uid()) $$;

create function public.stroiprice_catalog() returns jsonb
language sql stable security definer set search_path = ''
as $$ select jsonb_build_object('items', items, 'phone', phone) from stroiprice_private.catalog $$;

create function public.stroiprice_save_catalog(p_items jsonb, p_phone text) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not public.stroiprice_is_seller() then raise insufficient_privilege; end if;
  if p_items is not null and (
     jsonb_typeof(p_items) <> 'array' or octet_length(p_items::text) > 1500000
  ) then raise exception 'Invalid catalog'; end if;
  if p_phone is not null and p_phone !~ '^[0-9]{8,15}$' then raise exception 'Invalid phone'; end if;
  insert into stroiprice_private.catalog (items, phone) values (p_items, p_phone)
  on conflict (singleton) do update set
    items = coalesce(excluded.items, catalog.items), phone = coalesce(excluded.phone, catalog.phone);
end $$;

create function public.stroiprice_create_order(p_order jsonb) returns uuid
language plpgsql security definer set search_path = ''
as $$
declare new_id uuid := gen_random_uuid();
begin
  if p_order is null or octet_length(p_order::text) > 100000
     or jsonb_typeof(p_order->'items') is distinct from 'array'
     or coalesce(p_order->>'customerPhone','') !~ '^[0-9]{8,15}$'
     or coalesce(p_order->>'initialMode','') not in ('confirmed','offer')
     or coalesce(p_order->>'initialAmount','') !~ '^[0-9]{1,12}$'
     or coalesce(length(p_order->>'customerName'),0) not between 1 and 100
     or coalesce(length(p_order->>'comment'),0) > 300 then
    raise exception 'Invalid order';
  end if;
  if jsonb_array_length(p_order->'items') not between 1 and 250 then raise exception 'Invalid order size'; end if;
  insert into stroiprice_private.orders (id, details) values (new_id, jsonb_build_object(
    'id', 'SP-' || upper(left(new_id::text, 8)),
    'createdAt', now(),
    'sellerPhone', coalesce((select phone from stroiprice_private.catalog), '77787787737'),
    'customerName', p_order->>'customerName',
    'customerPhone', p_order->>'customerPhone',
    'comment', coalesce(p_order->>'comment',''),
    'initialMode', p_order->>'initialMode',
    'initialAmount', (p_order->>'initialAmount')::bigint,
    'items', p_order->'items',
    'history', '[]'::jsonb
  ));
  return new_id;
end $$;

create function public.stroiprice_read_order(p_id uuid, p_token uuid) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare result jsonb;
begin
  if p_token is null then
    if not public.stroiprice_is_seller() then raise insufficient_privilege; end if;
    select details || jsonb_build_object('buyerToken', buyer_token) into result
    from stroiprice_private.orders where id = p_id;
  else
    select details - 'customerPhone' - 'customerName' into result from stroiprice_private.orders
    where id = p_id and buyer_token = p_token and expires_at > now()
      and jsonb_array_length(details->'history') > 0;
  end if;
  return result;
end $$;

create function public.stroiprice_decide(
  p_id uuid, p_token uuid, p_version integer, p_action text, p_amount bigint, p_comment text
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  entry stroiprice_private.orders%rowtype;
  actor text;
  history jsonb;
  amount bigint;
begin
  if p_token is null then
    if not public.stroiprice_is_seller() then raise insufficient_privilege; end if;
    actor := 'seller';
  else
    actor := 'client';
  end if;
  select * into entry from stroiprice_private.orders
    where id = p_id and expires_at > now() and (actor = 'seller' or buyer_token = p_token) for update;
  if not found then raise insufficient_privilege; end if;
  history := entry.details->'history';
  if p_version is distinct from jsonb_array_length(history)
     or p_version >= 100
     or actor <> (case when p_version % 2 = 0 then 'seller' else 'client' end)
     or (history->-1->>'by' = 'client' and history->-1->>'action' = 'accepted')
     or p_action is null or p_action not in ('accepted','rejected','revised')
     or length(coalesce(p_comment,'')) > 280 then
    raise exception 'Invalid or stale decision';
  end if;
  amount := coalesce((history->-1->>'amount')::bigint, (entry.details->>'initialAmount')::bigint);
  if p_action = 'revised' then
    if p_amount is null or p_amount not between 0 and 999999999999 then raise exception 'Invalid amount'; end if;
    amount := p_amount;
  end if;
  update stroiprice_private.orders
    set details = jsonb_set(details, '{history}', history || jsonb_build_array(jsonb_build_object(
      'by', actor, 'action', p_action, 'amount', amount, 'comment', coalesce(p_comment,''), 'at', now()
    )))
    where id = p_id;
  return public.stroiprice_read_order(p_id, p_token);
end $$;

revoke all on function public.stroiprice_is_seller(), public.stroiprice_catalog(),
  public.stroiprice_save_catalog(jsonb,text), public.stroiprice_create_order(jsonb),
  public.stroiprice_read_order(uuid,uuid), public.stroiprice_decide(uuid,uuid,integer,text,bigint,text)
  from public, anon, authenticated;
grant execute on function public.stroiprice_is_seller(), public.stroiprice_save_catalog(jsonb,text) to authenticated;
grant execute on function public.stroiprice_catalog(), public.stroiprice_create_order(jsonb),
  public.stroiprice_read_order(uuid,uuid), public.stroiprice_decide(uuid,uuid,integer,text,bigint,text)
  to anon, authenticated;
commit;
