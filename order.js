const q = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(Math.round(Number(value) || 0)) + " ₸";
const escapeHTML = (value) => String(value ?? "").replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));

function decodeOrder(value) {
  try {
    const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
    const encoded = [...binary].map(char => "%" + char.charCodeAt(0).toString(16).padStart(2, "0")).join("");
    return JSON.parse(decodeURIComponent(encoded));
  } catch { return null; }
}

function encodeOrder(order) {
  const binary = unescape(encodeURIComponent(JSON.stringify(order)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function buildLink(nextOrder, view) {
  const url = new URL("order.html", window.location.href);
  url.searchParams.set("order", encodeOrder(nextOrder));
  url.searchParams.set("view", view);
  return url.toString();
}

function cleanPhone(value) { return String(value || "").replace(/\D/g, ""); }
function latest(order) { return Array.isArray(order.history) && order.history.length ? order.history[order.history.length - 1] : null; }
function listedTotal(order) { return order.items.reduce((sum, item) => sum + Number(item.listedPrice || 0) * Number(item.quantity || 0), 0); }
function offerTotal(order) { return order.items.reduce((sum, item) => sum + Number(item.offerPrice || item.listedPrice || 0) * Number(item.quantity || 0), 0); }
function currentTotal(order) { const entry = latest(order); return Number(entry?.amount ?? order.initialAmount ?? offerTotal(order)); }

function addHistory(order, entry) {
  return { ...order, history: [...(order.history || []), { at: new Date().toISOString(), ...entry }] };
}

function openWhatsApp(phone, message) {
  window.open(`https://wa.me/${cleanPhone(phone)}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

function historyText(order) {
  return (order.history || []).map(entry => {
    const author = entry.by === "seller" ? "Продавец" : "Клиент";
    const action = entry.action === "accepted" ? "принял цену" : entry.action === "rejected" ? "отклонил предложение" : "предложил новую цену";
    return `<li><strong>${author}</strong> ${action}${Number.isFinite(Number(entry.amount)) ? ` — ${money(entry.amount)}` : ""}${entry.comment ? ` <span>${escapeHTML(entry.comment)}</span>` : ""}</li>`;
  }).join("");
}

function baseMessage(order, entry) {
  const itemCount = order.items.reduce((total, item) => total + Number(item.quantity || 0), 0);
  const action = entry.action === "accepted" ? "принята" : entry.action === "rejected" ? "отклонена" : "изменена";
  return `Заявка №${order.id}\n\nЦена ${action}. Товаров: ${itemCount}.\nТекущая сумма: ${money(entry.amount ?? currentTotal(order))}`;
}

function renderActions(order, view) {
  const last = latest(order);
  const isSeller = view === "seller";
  const actor = isSeller ? "продавца" : "клиента";
  const oppositePhone = isSeller ? order.customerPhone : order.sellerPhone;
  const clientAccepted = last?.by === "client" && last?.action === "accepted";

  if (clientAccepted) {
    q("#orderActions").innerHTML = `<p class="eyebrow">РЕШЕНИЕ</p><h2>Заказ подтверждён</h2><p class="order-action-copy">Цена согласована. Свяжитесь в WhatsApp, чтобы уточнить наличие, доставку и оплату.</p><a class="button button-primary button-wide" href="https://wa.me/${cleanPhone(oppositePhone)}" target="_blank" rel="noopener">Открыть WhatsApp</a><ul class="order-history">${historyText(order)}</ul>`;
    return;
  }

  const roleTitle = isSeller ? "Решение продавца" : "Ваше решение";
  const defaultCopy = isSeller
    ? "Проверьте сумму и выберите действие. Клиенту придёт ссылка с вашим ответом."
    : "Проверьте ответ продавца. Вы можете принять цену, отклонить её или предложить новую.";
  q("#orderActions").innerHTML = `
    <p class="eyebrow">${isSeller ? "ДЕЙСТВИЕ ПРОДАВЦА" : "ДЕЙСТВИЕ КЛИЕНТА"}</p>
    <h2>${roleTitle}</h2>
    <p class="order-action-copy">${defaultCopy}</p>
    <div class="decision-buttons">
      <button class="button button-primary" type="button" data-decision="accepted">Принять цену</button>
      <button class="button button-secondary" type="button" data-decision="rejected">Отклонить</button>
      <button class="button button-secondary" type="button" data-decision="revised">Изменить цену</button>
    </div>
    <form class="revision-form" id="revisionForm" hidden>
      <label>Новая общая цена, ₸<input id="revisionPrice" required inputmode="decimal" placeholder="Например, 117000" /></label>
      <label>Комментарий <span class="optional">необязательно</span><textarea id="revisionComment" rows="3" maxlength="280" placeholder="Например: цена действует до конца недели"></textarea></label>
      <button class="button button-primary button-wide" type="submit">Отправить новую цену</button>
    </form>
    <ul class="order-history">${historyText(order)}</ul>`;

  q("[data-decision='revised']").addEventListener("click", () => { q("#revisionForm").hidden = false; q("#revisionPrice").focus(); });
  q("[data-decision='accepted']").addEventListener("click", () => sendDecision("accepted"));
  q("[data-decision='rejected']").addEventListener("click", () => sendDecision("rejected"));
  q("#revisionForm").addEventListener("submit", event => {
    event.preventDefault();
    const raw = q("#revisionPrice").value.replace(/\s/g, "").replace(",", ".");
    const amount = Math.round(Number(raw));
    if (!Number.isFinite(amount) || amount < 0) return;
    sendDecision("revised", amount, q("#revisionComment").value.trim());
  });

  function sendDecision(action, amount = currentTotal(order), comment = "") {
    const next = addHistory(order, { by: isSeller ? "seller" : "client", action, amount, comment });
    const nextView = isSeller ? "client" : "seller";
    const link = buildLink(next, nextView);
    const prefix = baseMessage(next, latest(next));
    const prompt = action === "accepted"
      ? "Заказ принят. Откройте карточку, чтобы подтвердить детали."
      : action === "rejected"
        ? "Предложение отклонено. В карточке можно предложить новую цену."
        : "Предложена новая цена. Откройте карточку, чтобы принять, отклонить или изменить её.";
    openWhatsApp(oppositePhone, `${prefix}\n\n${prompt}\n\nКарточка заявки:\n${link}`);
    q("#orderActions").insertAdjacentHTML("afterbegin", `<p class="action-result">Сообщение подготовлено. Проверьте его и отправьте в WhatsApp.</p>`);
  }
}

function renderOrder() {
  const params = new URLSearchParams(window.location.search);
  const order = decodeOrder(params.get("order") || "");
  const view = params.get("view") === "client" ? "client" : "seller";
  if (!order || !Array.isArray(order.items) || !order.items.length) {
    q("#orderTitle").textContent = "Заявка не найдена";
    q("#orderLead").textContent = "Откройте ссылку из сообщения WhatsApp или вернитесь в каталог.";
    q("#orderStatus").textContent = "Нет данных";
    q("#orderNotice").hidden = false;
    q("#orderNotice").textContent = "В ссылке нет корректных данных заявки.";
    return;
  }
  const last = latest(order);
  const isSeller = view === "seller";
  q("#orderEyebrow").textContent = isSeller ? "ЗАЯВКА ДЛЯ ПРОДАВЦА" : "ОТВЕТ ПО ЗАЯВКЕ";
  q("#orderTitle").textContent = isSeller ? `Заявка №${order.id}` : "Решение по вашей заявке";
  q("#orderLead").textContent = isSeller
    ? `Клиент: ${order.customerName || "не указан"}. Выберите решение по цене.`
    : last?.by === "seller" && last?.action === "accepted" ? "Продавец подтвердил цену. Примите её, отклоните или предложите другую." : "Откройте решение продавца и выберите дальнейшее действие.";
  q("#orderStatus").textContent = last?.action === "accepted" ? "Цена принята" : last?.action === "rejected" ? "Отклонено" : last?.action === "revised" ? "Новая цена" : "Ожидание ответа";
  q("#orderItems").innerHTML = order.items.map(item => `<article class="order-item"><div><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.unit || "ед.")} · ${Number(item.quantity || 0)} шт.</span></div><b>${money(Number(item.quantity || 0) * Number(item.listedPrice || 0))}</b></article>`).join("");
  q("#listedTotal").textContent = money(listedTotal(order));
  q("#negotiatedLabel").textContent = last?.action === "revised" ? "Новая цена" : order.initialMode === "confirmed" ? "Подтверждённая сумма" : "Предложенная сумма";
  q("#negotiatedTotal").textContent = money(currentTotal(order));
  if (order.comment) { q("#orderComment").hidden = false; q("#orderComment").textContent = `Комментарий клиента: ${order.comment}`; }
  q("#orderContent").hidden = false;
  renderActions(order, view);
}

renderOrder();
