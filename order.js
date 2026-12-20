const q = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(Math.round(Number(value) || 0)) + " ₸";
const escapeHTML = (value) => String(value ?? "").replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));

const id = new URLSearchParams(location.search).get("id");
const buyerToken = new URLSearchParams(location.hash.slice(1)).get("token");
const view = buyerToken ? "client" : "seller";
function cleanPhone(value) { return String(value || "").replace(/\D/g, ""); }
function latest(order) { return Array.isArray(order.history) && order.history.length ? order.history[order.history.length - 1] : null; }
function listedTotal(order) { return order.items.reduce((sum, item) => sum + Number(item.listedPrice || 0) * Number(item.quantity || 0), 0); }
function offerTotal(order) { return order.items.reduce((sum, item) => sum + Number(item.offerPrice || item.listedPrice || 0) * Number(item.quantity || 0), 0); }
function currentTotal(order) { const entry = latest(order); return Number(entry?.amount ?? order.initialAmount ?? offerTotal(order)); }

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

  const nextActor = order.history.length % 2 ? "client" : "seller";
  if (nextActor !== view) {
    q("#orderActions").innerHTML = `<h2>Ожидание ответа</h2><ul class="order-history">${historyText(order)}</ul>`;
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

  async function sendDecision(action, amount = currentTotal(order), comment = "") {
    const actions = q("#orderActions");
    actions.querySelectorAll("button").forEach(button => { button.disabled = true; });
    try {
      const next = await databaseCall("decide", {
        p_id: id, p_token: buyerToken, p_version: order.history.length,
        p_action: action, p_amount: amount, p_comment: comment
      });
      const link = orderLink(id, isSeller ? next.buyerToken : null);
      const prefix = baseMessage(next, latest(next));
      const message = `${prefix}\n\nКарточка заявки:\n${link}`;
      renderOrder(next);
      const send = document.createElement("a");
      send.className = "button button-primary button-wide";
      send.textContent = "Отправить ответ в WhatsApp";
      send.href = `https://wa.me/${cleanPhone(oppositePhone)}?text=${encodeURIComponent(message)}`;
      send.target = "_blank";
      send.rel = "noopener noreferrer";
      q("#orderActions").prepend(send);
    } catch (error) {
      const status = document.createElement("p");
      status.setAttribute("role", "status");
      status.textContent = `${error.message} Обновите карточку перед повтором.`;
      actions.prepend(status);
      actions.querySelectorAll("button").forEach(button => { button.disabled = false; });
    }
  }
}

function renderOrder(order) {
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

async function loadOrder() {
  const notice = q("#orderNotice");
  try {
    if (!id) throw new Error("Для старой заявки запросите новую ссылку у продавца.");
    const order = await databaseCall("read_order", { p_id: id, p_token: buyerToken });
    if (!order) throw new Error("Ссылка недействительна или её срок истёк.");
    renderOrder(order);
  } catch (error) {
    q("#orderTitle").textContent = "Заявка недоступна";
    q("#orderStatus").textContent = "Нет доступа";
    notice.hidden = false;
    notice.textContent = error.message;
    if (!buyerToken && id) {
      const link = document.createElement("a");
      link.href = "./";
      link.textContent = " Войдите в кабинет продавца и откройте заявку снова.";
      notice.append(link);
    }
  }
}

loadOrder();
