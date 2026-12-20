const database = window.supabase?.createClient(
  "https://pnzlfvwyswztdhqgtanh.supabase.co",
  "sb_publishable_1VPWwRxUYgtwPg2tDrDEYA_Ljz243e2"
);

async function databaseCall(name, args) {
  if (!database) throw new Error("Не удалось подключиться к базе.");
  const { data, error } = await database.rpc("stroiprice_" + name, args);
  if (error) throw new Error("Не удалось выполнить операцию. Проверьте доступ и попробуйте снова.");
  return data;
}

async function requestSellerLogin(email) {
  if (!database) throw new Error("Не удалось подключиться к базе.");
  const { error } = await database.auth.signInWithOtp({
    email, options: { shouldCreateUser: false, emailRedirectTo: new URL("./", location.href).href }
  });
  if (error) throw new Error("Не удалось отправить ссылку. Проверьте адрес и настройки почты Supabase.");
}

function orderLink(id, buyerToken = null) {
  const link = new URL("order.html", location.href);
  link.searchParams.set("id", id);
  if (buyerToken) link.hash = new URLSearchParams({ token: buyerToken }).toString();
  return link.href;
}
