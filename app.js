// Стартовая витрина раздела «Каменная вата». Цены служат только первым
// ориентиром и меняются продавцом в кабинете до публикации предложения.
const DEFAULT_CATALOG = [
  { id: "497313", code: "497313", name: "Плита минераловатная Технофас Эффект 1200 × 600 × 50 мм, 6 шт.", category: "Каменная вата", spec: "для фасада, 2,88 м² в пачке", price: 13397, unit: "пачка", status: "В наличии" },
  { id: "368218", code: "368218", name: "Плита минераловатная Техноблок Стандарт 1200 × 600 × 50 мм, 8 шт.", category: "Каменная вата", spec: "для стен и перегородок, 5,76 м²", price: 8035, unit: "упак.", status: "В наличии" },
  { id: "332797", code: "332797", name: "Плита минераловатная Роклайт 1200 × 600 × 50 мм, 8 шт.", category: "Каменная вата", spec: "универсальное утепление, 5,76 м²", price: 6112, unit: "пачка", status: "В наличии" },
  { id: "033273", code: "033273", name: "Плита минераловатная Роклайт 1200 × 600 × 100 мм, 6 шт.", category: "Каменная вата", spec: "для стен и кровли, 4,32 м²", price: 10179, unit: "пачка", status: "В наличии" },
  { id: "013870", code: "013870", name: "Плита минераловатная Техновент Проф 1200 × 600 × 50 мм, 6 шт.", category: "Каменная вата", spec: "для вентилируемого фасада, 4,32 м²", price: 11064, unit: "пачка", status: "В наличии" },
  { id: "012912", code: "012912", name: "Плита минераловатная Техноруф 45 1200 × 600 × 100 мм, 3 шт.", category: "Каменная вата", spec: "для плоской кровли, 2,16 м²", price: 14972, unit: "упак.", status: "В наличии" },
  { id: "012657", code: "012657", name: "Плита минераловатная Техновент Стандарт 1200 × 600 × 100 мм, 4 шт.", category: "Каменная вата", spec: "для вентилируемого фасада, 2,88 м²", price: 12288, unit: "упак.", status: "В наличии" },
  { id: "368167", code: "368167", name: "Техноблок Оптима 1200 × 600 × 50 мм, 8 плит", category: "Каменная вата", spec: "для стен и перегородок, 5,76 м²", price: 9771, unit: "упак.", status: "В наличии" },
  { id: "4694176", code: "4694176", name: "Плита минераловатная MakWool Фасад 1000 × 600 × 50 мм, 6 шт.", category: "Каменная вата", spec: "фасадное утепление, 3,6 м²", price: 10884, unit: "м²", status: "В наличии" },
  { id: "4694124", code: "4694124", name: "Плита минераловатная MakWool Инсайд 1000 × 600 × 100 мм, 3 шт.", category: "Каменная вата", spec: "для внутренних стен, 1,8 м²", price: 5613, unit: "м²", status: "В наличии" },
  { id: "4694119", code: "4694119", name: "Плита минераловатная MakWool Инсайд 1000 × 600 × 50 мм, 6 шт.", category: "Каменная вата", spec: "для внутренних стен, 3,6 м²", price: 5613, unit: "м²", status: "В наличии" },
  { id: "4694107", code: "4694107", name: "Плита минераловатная MakWool Лайт 1000 × 600 × 50 мм, 6 шт.", category: "Каменная вата", spec: "лёгкое утепление, 3,6 м²", price: 4272, unit: "м²", status: "В наличии" },
  { id: "4509631", code: "4509631", name: "Плита минераловатная IZOTERM П-75 1000 × 600 × 50 мм, 6 шт.", category: "Каменная вата", spec: "плотность 60 кг/м³, 3,6 м²", price: 4077, unit: "упак.", status: "В наличии" },
  { id: "4516160", code: "4516160", name: "Плита минераловатная IZOTERM П-175 М130 1000 × 600 × 50 мм, 5 шт.", category: "Каменная вата", spec: "плотность 121 кг/м³, 3 м²", price: 6928, unit: "упак.", status: "В наличии" },
  { id: "4494014", code: "4494014", name: "Плита минераловатная IZOTERM П-175 М160 1000 × 600 × 80 мм, 3 шт.", category: "Каменная вата", spec: "плотность 160 кг/м³, 1,8 м²", price: 8110, unit: "упак.", status: "В наличии" },
  { id: "368198", code: "368198", name: "Плита минераловатная Техноблок Проф 1200 × 600 × 100 мм", category: "Каменная вата", spec: "для стен, 2,88 м²", price: 11824, unit: "м²", status: "В наличии" },
  { id: "601018", code: "601018", name: "Роклайт 50% компрессия 1200 × 600 × 50 мм, 12 плит", category: "Каменная вата", spec: "для скатной кровли и стен, 8,64 м²", price: 7150, unit: "упак.", status: "В наличии" },
  { id: "072831", code: "072831", name: "Техноруф Н Проф Клин 2,1%, элемент C, 1200 × 600 × 50 мм", category: "Каменная вата", spec: "уклонообразующий слой для плоской кровли", price: 218801, unit: "поддон", status: "В наличии" },
  { id: "692931", code: "692931", name: "Плита Техноруф Н Проф Клин 4,2%, элемент Б, 1200 × 600 × 40/65 мм", category: "Каменная вата", spec: "уклонообразующий слой для плоской кровли", price: 337456, unit: "поддон", status: "В наличии" },
  { id: "4516359", code: "4516359", name: "Плита минераловатная IZOTERM П-125 М120 1000 × 600 × 50 мм, 6 шт.", category: "Каменная вата", spec: "плотность 120 кг/м³, 3,6 м²", price: 7740, unit: "упак.", status: "В наличии" },
  { id: "431829", code: "431829", name: "Плита минераловатная Техноблок Проф 1200 × 600 × 50 мм, 5,76 м²", category: "Каменная вата", spec: "для стен и перегородок", price: 8868, unit: "пачка", status: "В наличии" }
];

// Стартовые карточки остальных разделов. Полная загрузка выполняется продавцом
// через CSV/JSON из согласованного прайс-листа, а не автоматически с чужого сайта.
DEFAULT_CATALOG.push(
  { id: "678533", code: "678533", name: "Гибкая черепица ТЕХНОНИКОЛЬ Оптима, коричневый", category: "Гибкая черепица", spec: "кровельное покрытие", price: 6692, unit: "упак.", status: "В наличии" },
  { id: "126404", code: "126404", name: "Гибкая черепица ТЕХНОНИКОЛЬ SHINGLAS Кадриль, Клён", category: "Гибкая черепица", spec: "кровельное покрытие", price: 10007, unit: "пачка", status: "В наличии" },
  { id: "420915", code: "420915", name: "Мастика битумная холодная AquaMast для фундамента, 3 кг", category: "Обмазочная гидроизоляция", spec: "холодное нанесение", price: 5835, unit: "шт.", status: "В наличии" },
  { id: "418324", code: "418324", name: "Экструзионный пенополистирол Carbon Eco 1200 × 600 × 20 мм, 14,39 м²", category: "XPS", spec: "серия Carbon Eco", price: 13755, unit: "упак.", status: "В наличии" },
  { id: "418321", code: "418321", name: "Экструзионный пенополистирол Carbon Eco 1180 × 580 × 30 мм, 8,9 м²", category: "XPS", spec: "L-кромка, серия Carbon Eco", price: 11906, unit: "упак.", status: "В наличии" },
  { id: "418318", code: "418318", name: "Экструзионный пенополистирол Carbon Eco 1180 × 580 × 50 мм, 5,48 м²", category: "XPS", spec: "L-кромка, серия Carbon Eco", price: 11732, unit: "упак.", status: "В наличии" },
  { id: "418292", code: "418292", name: "Экструзионный пенополистирол ТЕХНОПЛЕКС 1180 × 580 × 30 мм, 8,89 м²", category: "XPS", spec: "L-кромка", price: 14027, unit: "упак.", status: "В наличии" },
  { id: "418287", code: "418287", name: "Экструзионный пенополистирол ТЕХНОПЛЕКС 1180 × 580 × 50 мм, 4,11 м²", category: "XPS", spec: "L-кромка", price: 8720, unit: "упак.", status: "В наличии" },
  { id: "166840", code: "166840", name: "XPS ТЕХНОПЛЕКС FAS 1180 × 580 × 50 мм, 6 плит", category: "XPS", spec: "для фасада", price: 10415, unit: "упак.", status: "В наличии" },
  { id: "068898", code: "068898", name: "Фасадная плитка HAUBERK, Баварский кирпич", category: "Фасадная плитка", spec: "7,114 м² в пачке", price: 14229, unit: "пачка", status: "В наличии" },
  { id: "139423", code: "139423", name: "Фасадная плитка HAUBERK Оптима, Шотландский Кирпич", category: "Фасадная плитка", spec: "коллекция Оптима", price: 11672, unit: "пачка", status: "В наличии" },
  { id: "139371", code: "139371", name: "Фасадная плитка HAUBERK Оптима, Альпийский Кирпич", category: "Фасадная плитка", spec: "коллекция Оптима", price: 10264, unit: "пачка", status: "В наличии" },
  { id: "057824", code: "057824", name: "HAUBERK уголок металлический внутренний, коричнево-бежевый", category: "Фасадная плитка", spec: "доборный элемент", price: 3980, unit: "шт.", status: "В наличии" },
  { id: "057822", code: "057822", name: "HAUBERK уголок металлический внешний, коричнево-бежевый", category: "Фасадная плитка", spec: "доборный элемент", price: 3980, unit: "шт.", status: "В наличии" },
  { id: "057820", code: "057820", name: "HAUBERK наличник оконный металлический, коричнево-бежевый", category: "Фасадная плитка", spec: "доборный элемент", price: 4445, unit: "шт.", status: "В наличии" },
  { id: "4439686", code: "4439686", name: "КАЛЕВАЛА ЭкоДом OSB-3 Е0,5 НШ 2500 × 1250 × 9 мм", category: "ОСБ (OSB)", spec: "OSB-3, влагостойкая", price: 4446, unit: "шт.", status: "В наличии" },
  { id: "4472390", code: "4472390", name: "Плита НЛК OSB-3 ECO 2500 × 1250 × 6 мм", category: "ОСБ (OSB)", spec: "OSB-3", price: 3641, unit: "шт.", status: "Под заказ" },
  { id: "4482890", code: "4482890", name: "Плита OSB-3 Ultraply E1 НШ 2500 × 1250 × 15 мм", category: "ОСБ (OSB)", spec: "OSB-3, Россия", price: 8902, unit: "шт.", status: "В наличии" },
  { id: "4482888", code: "4482888", name: "Плита OSB-3 Ultraply E1 НШ 2500 × 1250 × 9 мм", category: "ОСБ (OSB)", spec: "OSB-3, Россия", price: 5512, unit: "шт.", status: "В наличии" },
  { id: "4293500", code: "4293500", name: "Плита OSB-3 Ultraply E1 НШ 2440 × 1220 × 9 мм", category: "ОСБ (OSB)", spec: "OSB-3, Россия", price: 4892, unit: "шт.", status: "В наличии" },
  { id: "4488198", code: "4488198", name: "КАЛЕВАЛА ЭкоДом OSB-3 Е0,5 НШ 2500 × 1250 × 15 мм", category: "ОСБ (OSB)", spec: "OSB-3", price: 7536, unit: "шт.", status: "Под заказ" },
  { id: "4488196", code: "4488196", name: "КАЛЕВАЛА ЭкоДом OSB-3 Е0,5 НШ 2500 × 1250 × 18 мм", category: "ОСБ (OSB)", spec: "OSB-3", price: 8488, unit: "шт.", status: "В наличии" },
  { id: "4439687", code: "4439687", name: "КАЛЕВАЛА ЭкоДом OSB-3 Е0,5 НШ 2500 × 1250 × 12 мм", category: "ОСБ (OSB)", spec: "OSB-3", price: 5658, unit: "шт.", status: "В наличии" },
  { id: "4707959", code: "4707959", name: "Плёнка отражающая парогидроизоляционная Новитекс В 1600 × 31250", category: "Паро- и гидроветрозащита", spec: "чёрная, 29 г/м²", price: 2644, unit: "рулон", status: "В наличии" },
  { id: "4502348", code: "4502348", name: "Плёнка паро-гидроизоляционная ИЗОСПАН D, 70 м²", category: "Паро- и гидроветрозащита", spec: "для паро- и гидроизоляции", price: 25941, unit: "рулон", status: "В наличии" },
  { id: "4517307", code: "4517307", name: "Плёнка гидроветрозащитная ОНДУТИС Smart D 1,5 × 46,66 м", category: "Паро- и гидроветрозащита", spec: "70 м², 80 г/м²", price: 16776, unit: "рулон", status: "В наличии" },
  { id: "4517299", code: "4517299", name: "Плёнка строительная пароизоляционная ОНДУТИС Smart Б 1500 × 46666", category: "Паро- и гидроветрозащита", spec: "пароизоляция", price: 12308, unit: "рулон", status: "Под заказ" },
  { id: "4515879", code: "4515879", name: "Плёнка влаго-ветрозащитная ОНДУТИС Smart А 1500 × 46666", category: "Паро- и гидроветрозащита", spec: "влаго- и ветрозащита", price: 17686, unit: "рулон", status: "В наличии" },
  { id: "4504676", code: "4504676", name: "Плёнка пароизоляционная Изоспан В 1,6 × 43,75 м", category: "Паро- и гидроветрозащита", spec: "70 г/м²", price: 12456, unit: "рулон", status: "Под заказ" },
  { id: "105773", code: "105773", name: "Универсальная пароизоляционная плёнка ISOBOX D", category: "Паро- и гидроветрозащита", spec: "универсальная", price: 20084, unit: "рулон", status: "В наличии" },
  { id: "4522297", code: "4522297", name: "Плёнка гидроветрозащитная Новитекс А 1,6 × 31,25 м", category: "Паро- и гидроветрозащита", spec: "38 г/м²", price: 2644, unit: "рулон", status: "В наличии" }
);

const SOURCE_CATALOG = Array.isArray(window.STROIPRICE_IMPORTED_CATALOG) && window.STROIPRICE_IMPORTED_CATALOG.length
  ? window.STROIPRICE_IMPORTED_CATALOG
  : DEFAULT_CATALOG;

const formatMoney = (value) => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(Math.round(Number(value) || 0)) + " ₸";
const clone = (value) => JSON.parse(JSON.stringify(value));
const getSaved = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const DEFAULT_SELLER_PHONE = "77787787737";
let catalog = clone(SOURCE_CATALOG);
let basket = getSaved("stroiprice-basket", []);
let selectedCategories = new Set();
let favorites = new Set(getSaved("stroiprice-favorites", []));
let showOnlyFavorites = false;
let visibleLimit = 12;
let sellerPhone = DEFAULT_SELLER_PHONE;
let requestMode = "offer";

const el = (selector) => document.querySelector(selector);
const productsGrid = el("#productsGrid");
const categoryFilters = el("#categoryFilters");
const basketPanel = el("#basketPanel");
const overlay = el("#overlay");
const toast = el("#toast");

function flash(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(flash.timer);
  flash.timer = window.setTimeout(() => { toast.hidden = true; }, 3300);
}

function persist() {
  save("stroiprice-basket", basket);
  save("stroiprice-favorites", [...favorites]);
}

function categoryMenu() {
  const categories = catalog.map(item => ({ group: item.section || "Другие разделы", name: item.category || "Без категории" }));
  return [...new Map(categories.map(item => [`${item.group}\u0000${item.name}`, item])).values()];
}

function filteredCatalog() {
  const phrase = el("#searchInput").value.trim().toLocaleLowerCase("ru");
  const onlyStock = el("#stockOnly").checked;
  return catalog.filter(item => {
    const matchCategory = selectedCategories.size === 0 || selectedCategories.has(item.category);
    const matchText = !phrase || [item.name, item.category, item.code, item.spec].join(" ").toLocaleLowerCase("ru").includes(phrase);
    const matchStock = !onlyStock || item.status === "В наличии";
    const matchFavorite = !showOnlyFavorites || favorites.has(item.id);
    return matchCategory && matchText && matchStock && matchFavorite;
  });
}

function renderFilters() {
  const groups = categoryMenu().reduce((result, item) => {
    if (!result[item.group]) result[item.group] = [];
    result[item.group].push(item.name);
    return result;
  }, Object.create(null));
  categoryFilters.innerHTML = `<button class="all-categories ${selectedCategories.size === 0 ? "active" : ""}" type="button" id="allCategories">Все товары <span>${catalog.length}</span></button>${Object.entries(groups).map(([group, names]) => `
    <div class="category-group"><p class="category-group-title">${escapeHTML(group)}</p>${names.map(category => {
      const count = catalog.filter(item => item.category === category).length;
      return `<label class="category-check"><input type="checkbox" data-category-check="${escapeHTML(category)}" ${selectedCategories.has(category) ? "checked" : ""} /><span>${escapeHTML(category)}</span><b>${count}</b></label>`;
    }).join("")}</div>`).join("")}`;
  el("#allCategories").addEventListener("click", () => { selectedCategories.clear(); visibleLimit = 12; renderAll(); });
  categoryFilters.querySelectorAll("[data-category-check]").forEach(input => input.addEventListener("change", () => {
    const category = input.dataset.categoryCheck;
    if (input.checked) selectedCategories.add(category); else selectedCategories.delete(category);
    visibleLimit = 12;
    renderAll();
  }));
}

function renderProducts() {
  const visible = filteredCatalog();
  const sort = el("#sortSelect").value;
  const sorted = [...visible].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name") return a.name.localeCompare(b.name, "ru");
    return 0;
  });
  const shown = sorted.slice(0, visibleLimit);
  const sourceDate = window.STROIPRICE_CATALOG_META?.sourceDate;
  el("#catalogMeta").textContent = `Показано: ${shown.length} из ${visible.length} · всего в прайсе ${catalog.length}${sourceDate ? ` · прайс от ${sourceDate}` : ""}`;
  productsGrid.innerHTML = shown.map(item => `
    <article class="product-card">
      <div class="product-topline"><span>Код ${escapeHTML(item.code || "—")}</span><span class="product-actions"><span class="status ${item.status === "В наличии" ? "" : "order"}">${escapeHTML(item.status || "Под заказ")}</span><button class="favorite-button ${favorites.has(item.id) ? "active" : ""}" type="button" data-favorite="${escapeHTML(item.id)}" aria-label="${favorites.has(item.id) ? "Убрать из избранного" : "Добавить в избранное"}" aria-pressed="${favorites.has(item.id)}">${favorites.has(item.id) ? "★" : "☆"}</button></span></div>
      <p class="product-category">${escapeHTML(item.category)}</p>
      <h3>${escapeHTML(item.name)}</h3>
      <p class="product-spec">${escapeHTML(item.spec || "Характеристика уточняется")}</p>
      <div class="product-bottom">
        <div><span class="price-label">Цена</span><p class="price">${formatMoney(item.price)}</p><span class="unit">за ${escapeHTML(item.unit || "ед.")}</span></div>
        <button class="add-button" type="button" data-add="${escapeHTML(item.id)}">В заявку</button>
      </div>
    </article>`).join("");
  el("#emptyState").hidden = visible.length !== 0;
  productsGrid.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => addToBasket(button.dataset.add)));
  productsGrid.querySelectorAll("[data-favorite]").forEach(button => button.addEventListener("click", () => toggleFavorite(button.dataset.favorite)));
  el("#showMore").hidden = shown.length >= visible.length;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function addToBasket(id) {
  const item = catalog.find(product => product.id === id);
  if (!item) return;
  const line = basket.find(product => product.id === id);
  if (line) line.quantity += 1;
  else basket.push({ id, quantity: 1, offerPrice: item.price });
  persist(); renderBasket(); flash("Товар добавлен в заявку");
}

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  persist();
  renderProducts();
  renderFavoritesButton();
  flash(favorites.has(id) ? "Товар добавлен в избранное" : "Товар убран из избранного");
}

function renderFavoritesButton() {
  const button = el("#favoritesButton");
  button.classList.toggle("active", showOnlyFavorites);
  button.setAttribute("aria-pressed", String(showOnlyFavorites));
  el("#favoritesCount").textContent = favorites.size;
}

function getLineProduct(line) { return catalog.find(product => product.id === line.id); }
function basketTotals() {
  return basket.reduce((totals, line) => {
    const product = getLineProduct(line);
    if (!product) return totals;
    totals.price += product.price * line.quantity;
    totals.offer += Number(line.offerPrice || 0) * line.quantity;
    return totals;
  }, { price: 0, offer: 0 });
}

function renderBasket() {
  basket = basket.filter(line => getLineProduct(line));
  const hasItems = basket.length > 0;
  const totals = basketTotals();
  const quantity = basket.reduce((amount, line) => amount + line.quantity, 0);
  el("#basketCount").textContent = quantity;
  el("#floatingCartCount").textContent = quantity;
  el("#floatingCartItems").textContent = `${quantity} ${pluralizeItems(quantity)}`;
  el("#floatingCartTotal").textContent = formatMoney(totals.offer);
  el("#floatingCart").hidden = !hasItems || basketPanel.classList.contains("open");
  el("#basketEmpty").hidden = hasItems;
  el("#basketSummary").hidden = !hasItems;
  el("#basketItems").innerHTML = basket.map(line => {
    const product = getLineProduct(line);
    return `<article class="basket-item">
      <div class="basket-item-head"><p class="basket-item-name">${escapeHTML(product.name)}</p><button class="delete-item" type="button" data-remove="${escapeHTML(product.id)}">Удалить</button></div>
      <p class="basket-base-price">Прайс: ${formatMoney(product.price)} за ${escapeHTML(product.unit)}</p>
      <div class="item-controls">
        <div class="quantity-control" aria-label="Количество"><button type="button" data-step="-1" data-id="${escapeHTML(product.id)}" aria-label="Уменьшить">−</button><input data-quantity="${escapeHTML(product.id)}" value="${Number(line.quantity)}" inputmode="numeric" aria-label="Количество ${escapeHTML(product.name)}" /><button type="button" data-step="1" data-id="${escapeHTML(product.id)}" aria-label="Увеличить">+</button></div>
        <div class="offer-price"><label for="offer-${escapeHTML(product.id)}">Ваша цена за ${escapeHTML(product.unit)}</label><input id="offer-${escapeHTML(product.id)}" data-offer="${escapeHTML(product.id)}" value="${Number(line.offerPrice)}" inputmode="decimal" aria-label="Ваша цена" /></div>
      </div>
      <div class="item-subtotal">Ваше предложение: ${formatMoney(line.offerPrice * line.quantity)}</div>
    </article>`;
  }).join("");
  el("#priceTotal").textContent = formatMoney(totals.price);
  el("#offerTotal").textContent = formatMoney(totals.offer);
  el("#basketItems").querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => {
    basket = basket.filter(line => line.id !== button.dataset.remove); persist(); renderBasket();
  }));
  el("#basketItems").querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
    const line = basket.find(item => item.id === button.dataset.id);
    line.quantity = Math.max(1, line.quantity + Number(button.dataset.step)); persist(); renderBasket();
  }));
  el("#basketItems").querySelectorAll("[data-quantity]").forEach(input => input.addEventListener("change", () => {
    const line = basket.find(item => item.id === input.dataset.quantity);
    line.quantity = Math.max(1, Math.floor(Number(input.value) || 1)); persist(); renderBasket();
  }));
  el("#basketItems").querySelectorAll("[data-offer]").forEach(input => input.addEventListener("change", () => {
    const line = basket.find(item => item.id === input.dataset.offer);
    line.offerPrice = Math.max(0, Math.round(Number(String(input.value).replace(/\s/g, "").replace(",", ".")) || 0)); persist(); renderBasket();
  }));
}

function pluralizeItems(count) {
  const remainder = count % 100;
  const last = count % 10;
  if (remainder > 10 && remainder < 20) return "товаров";
  if (last === 1) return "товар";
  if (last > 1 && last < 5) return "товара";
  return "товаров";
}

function openBasket() { basketPanel.classList.add("open"); basketPanel.setAttribute("aria-hidden", "false"); overlay.hidden = false; el("#floatingCart").hidden = true; }
function closeBasket() { basketPanel.classList.remove("open"); basketPanel.setAttribute("aria-hidden", "true"); overlay.hidden = true; renderBasket(); }

function renderSellerPrices() {
  const query = el("#sellerProductSearch").value.trim().toLocaleLowerCase("ru");
  const matches = catalog.filter(item => !query || `${item.name} ${item.code} ${item.category}`.toLocaleLowerCase("ru").includes(query));
  const shown = matches.slice(0, 100);
  el("#sellerPriceList").innerHTML = `${matches.length > 100 ? `<p class="seller-list-note">Показаны первые 100 из ${matches.length}; сузьте поиск.</p>` : ""}${shown.map(item => `<label class="seller-price-row"><span><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.category)} · ${escapeHTML(item.unit)}</span></span><input data-seller-price="${escapeHTML(item.id)}" type="number" min="0" step="1" value="${item.price}" aria-label="Цена для ${escapeHTML(item.name)}" /></label>`).join("")}`;
}

function renderAll() { renderFilters(); renderProducts(); renderBasket(); renderSellerPrices(); renderFavoritesButton(); }

el("#searchInput").addEventListener("input", () => { visibleLimit = 12; renderProducts(); });
el("#sortSelect").addEventListener("change", renderProducts);
el("#stockOnly").addEventListener("change", () => { visibleLimit = 12; renderProducts(); });
el("#resetFilters").addEventListener("click", () => {
  selectedCategories.clear();
  showOnlyFavorites = false;
  visibleLimit = 12;
  el("#searchInput").value = "";
  el("#stockOnly").checked = false;
  renderAll();
});
el("#mobileFilterButton").addEventListener("click", () => el("#filters").classList.toggle("show"));
el("#openBasket").addEventListener("click", openBasket);
el("#floatingCart").addEventListener("click", openBasket);
el("#closeBasket").addEventListener("click", closeBasket);
overlay.addEventListener("click", closeBasket);
el("#heroHowItWorks").addEventListener("click", () => el("#howItWorks").scrollIntoView({ behavior: "smooth" }));
el("#showMore").addEventListener("click", () => { visibleLimit += 12; renderProducts(); });
el("#favoritesButton").addEventListener("click", () => { showOnlyFavorites = !showOnlyFavorites; visibleLimit = 12; renderProducts(); renderFavoritesButton(); });

const sellerModal = el("#sellerModal");
el("#sellerModeButton").addEventListener("click", async () => {
  sellerModal.showModal();
  try {
    if (!await databaseCall("is_seller")) return;
    el("#sellerLogin").hidden = true;
    el("#sellerDashboard").hidden = false;
    el("#sellerWhatsapp").value = sellerPhone;
    renderSellerPrices();
  } catch {
    el("#sellerEmail").focus();
  }
});
el("#closeSellerLogin").addEventListener("click", () => sellerModal.close());
el("#closeSellerDashboard").addEventListener("click", () => sellerModal.close());
el("#sellerLoginButton").addEventListener("click", async () => {
  const input = el("#sellerEmail");
  if (!input.value || !input.reportValidity()) return;
  const button = el("#sellerLoginButton");
  const message = el("#sellerLoginMessage");
  button.disabled = true;
  message.hidden = false;
  try {
    await requestSellerLogin(input.value.trim());
    message.textContent = "Проверьте почту и откройте ссылку. Затем снова откройте кабинет продавца.";
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
sellerModal.addEventListener("close", () => {
  el("#sellerLogin").hidden = false;
  el("#sellerDashboard").hidden = true;
  el("#sellerLoginMessage").hidden = true;
});
el("#sellerLogout").addEventListener("click", async () => {
  const { error } = await database.auth.signOut({ scope: "local" });
  if (error) { flash("Не удалось выйти."); return; }
  sellerModal.close();
});
el("#saveWhatsapp").addEventListener("click", async () => {
  const phone = el("#sellerWhatsapp").value.replace(/\D/g, "");
  if (!/^[0-9]{8,15}$/.test(phone)) { flash("Проверьте номер WhatsApp."); return; }
  try {
    await databaseCall("save_catalog", { p_items: null, p_phone: phone });
    sellerPhone = phone;
    flash("Номер WhatsApp сохранён");
  } catch (error) { flash(error.message); }
});
el("#savePrices").addEventListener("click", async () => {
  const prices = new Map([...el("#sellerPriceList").querySelectorAll("[data-seller-price]")]
    .map(input => [input.dataset.sellerPrice, Math.max(0, Math.round(Number(input.value) || 0))]));
  const updated = catalog.map(item => prices.has(item.id) ? { ...item, price: prices.get(item.id) } : item);
  try {
    await databaseCall("save_catalog", { p_items: updated, p_phone: null });
    catalog = updated;
    renderAll();
    flash("Цены сохранены");
  } catch (error) { flash(error.message); }
});
el("#sellerProductSearch").addEventListener("input", renderSellerPrices);
function parseCsv(text) {
  const rows = [];
  const firstLine = text.split(/\r?\n/, 1)[0] || "";
  const delimiter = firstLine.includes(";") ? ";" : ",";
  let row = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && quoted && next === '"') { cell += '"'; index += 1; }
    else if (char === '"') quoted = !quoted;
    else if (!quoted && char === delimiter) { row.push(cell.trim()); cell = ""; }
    else if (!quoted && (char === "\n" || char === "\r")) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(value => value)) rows.push(row);
      row = []; cell = "";
    } else cell += char;
  }
  row.push(cell.trim());
  if (row.some(value => value)) rows.push(row);
  if (rows.length < 2) throw new Error("В CSV должны быть заголовки и хотя бы одна строка.");
  const headers = rows.shift().map(header => header.toLocaleLowerCase("ru").replace(/^\uFEFF/, "").trim());
  return rows.map(row => Object.fromEntries(headers.map((header, index) => [header, row[index] || ""])));
}

function normalizeImportedCatalog(raw) {
  if (!Array.isArray(raw) || !raw.length) throw new Error("Нужен непустой список товаров.");
  return raw.map((item, index) => {
    const name = item.name || item["наименование"] || item["товар"];
    const category = item.category || item["категория"];
    const rawPrice = item.price ?? item["цена"];
    const unit = item.unit || item["единица"] || item["ед.изм."];
    const status = item.status || item["статус"] || item["наличие"];
    const code = item.code || item["код"] || item["артикул"] || "—";
    const price = Number(String(rawPrice ?? "").replace(/\s/g, "").replace(",", "."));
    if (!name || !category || !Number.isFinite(price) || !unit) throw new Error(`Строка ${index + 1}: нужны name (или Наименование), category, price и unit.`);
    return {
      id: String(item.id || `import-${Date.now()}-${index}`), code: String(code), name: String(name), category: String(category),
      spec: String(item.spec || item["характеристика"] || "Характеристика уточняется"), price: Math.max(0, Math.round(price)), unit: String(unit),
      status: String(status).toLocaleLowerCase("ru").includes("налич") ? "В наличии" : "Под заказ"
    };
  });
}

async function replaceCatalog(raw) {
  const updated = normalizeImportedCatalog(raw);
  await databaseCall("save_catalog", { p_items: updated, p_phone: null });
  catalog = updated;
  basket = [];
  selectedCategories.clear();
  visibleLimit = 12;
  persist();
  renderAll();
  el("#catalogImport").value = "";
  flash(`Каталог из ${catalog.length} товаров загружен и готов к проверке`);
}

el("#importCatalog").addEventListener("click", async () => {
  try {
    const source = el("#catalogImport").value.trim();
    if (!source) throw new Error("Вставьте JSON или выберите файл CSV/JSON.");
    await replaceCatalog(source.startsWith("[") ? JSON.parse(source) : parseCsv(source));
  } catch (error) { flash(`Не удалось загрузить: ${error.message}`); }
});

el("#catalogFile").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const raw = file.name.toLocaleLowerCase("ru").endsWith(".json") ? JSON.parse(text) : parseCsv(text);
    await replaceCatalog(raw);
  } catch (error) { flash(`Не удалось загрузить файл: ${error.message}`); }
  event.target.value = "";
});

el("#downloadTemplate").addEventListener("click", () => {
  const template = "id;code;name;category;spec;price;unit;status\n1;SM-001;Пример товара;Сухие смеси;25 кг;3200;мешок;В наличии\n";
  const url = URL.createObjectURL(new Blob(["\uFEFF" + template], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url; link.download = "shablon-kataloga.csv"; link.click();
  URL.revokeObjectURL(url);
});

function openRequestModal(mode) {
  requestMode = mode;
  const confirmed = mode === "confirmed";
  el("#requestEyebrow").textContent = confirmed ? "ПОДТВЕРЖДЕНИЕ ПО ПРАЙСУ" : "ЗАПРОС ДРУГОЙ ЦЕНЫ";
  el("#requestTitle").textContent = confirmed ? "Подтвердить заказ по прайсу" : "Предложить свою цену";
  el("#requestSubmitButton").textContent = confirmed ? "Отправить подтверждение в WhatsApp" : "Отправить предложение в WhatsApp";
  el("#requestModal").showModal();
}

el("#confirmOrderButton").addEventListener("click", () => openRequestModal("confirmed"));
el("#checkoutButton").addEventListener("click", () => openRequestModal("offer"));
el("#closeRequestModal").addEventListener("click", () => el("#requestModal").close());
el("#requestForm").addEventListener("submit", async event => {
  event.preventDefault();
  const name = el("#customerName").value.trim();
  const phone = el("#customerPhone").value.trim();
  if (!name || !/^[0-9]{8,15}$/.test(phone.replace(/\D/g, ""))) { flash("Проверьте имя и телефон."); return; }
  if (el("#requestSubmitButton").disabled) return;
  if (!sellerPhone || sellerPhone.length < 8) { flash("Продавец ещё не настроил номер WhatsApp. Уточните номер и повторите."); return; }
  const totals = basketTotals();
  const confirmed = requestMode === "confirmed";
  const lines = basket.map((line, index) => {
    const product = getLineProduct(line);
    const offerLine = confirmed ? "" : `\n   Предложение клиента: ${formatMoney(line.offerPrice)} / ${product.unit}`;
    return `${index + 1}. ${product.name}\n   Количество: ${line.quantity} ${product.unit}\n   Прайс: ${formatMoney(product.price)} / ${product.unit}${offerLine}`;
  }).join("\n\n");
  const comment = el("#customerComment").value.trim();
  const order = {
    customerName: name,
    customerPhone: phone.replace(/\D/g, ""),
    comment,
    initialMode: confirmed ? "confirmed" : "offer",
    initialAmount: confirmed ? totals.price : totals.offer,
    items: basket.map(line => {
      const product = getLineProduct(line);
      return { name: product.name, unit: product.unit, quantity: line.quantity, listedPrice: product.price, offerPrice: line.offerPrice };
    })
  };
  const button = el("#requestSubmitButton");
  button.disabled = true;
  let orderId;
  try {
    orderId = await databaseCall("create_order", { p_order: order });
  } catch (error) {
    flash(error.message);
    return;
  } finally {
    button.disabled = false;
  }
  const sellerOrderLink = orderLink(orderId);
  const result = confirmed
    ? `Подтверждаю заказ по опубликованному прайсу. Откройте карточку заявки и выберите решение.`
    : `Прошу рассмотреть мою цену. Откройте карточку: там можно принять, отклонить или предложить другую цену.`;
  const offerTotal = confirmed ? "" : `\nИтого по моему предложению: ${formatMoney(totals.offer)}`;
  const message = `Заявка с сайта СтройПрайс\n\nКлиент: ${name}\nТелефон: ${phone}${comment ? `\nКомментарий: ${comment}` : ""}\n\n${lines}\n\nИтого по прайсу: ${formatMoney(totals.price)}${offerTotal}\n\n${result}\n\nКарточка заявки:\n${sellerOrderLink}`;
  const send = document.createElement("a");
  send.className = "button button-primary button-wide";
  send.textContent = "Открыть WhatsApp и отправить";
  send.href = `https://wa.me/${sellerPhone}?text=${encodeURIComponent(message)}`;
  send.target = "_blank";
  send.rel = "noopener noreferrer";
  button.replaceWith(send);
  el("#requestModal").addEventListener("close", () => send.replaceWith(button), { once: true });
});

function syncReplyDecision() {
  const decision = el("#replyDecision").value;
  const priceInput = el("#replyPrice");
  const priceLabel = priceInput.closest("label");
  const wantsPrice = decision === "revised";
  priceInput.required = wantsPrice;
  priceInput.placeholder = wantsPrice ? "Например, 117000" : "Необязательно";
  priceLabel.classList.toggle("muted-field", !wantsPrice);
}

el("#replyDecision").addEventListener("change", syncReplyDecision);
el("#sendSellerReply").addEventListener("click", () => {
  const clientPhone = el("#replyCustomerPhone").value.replace(/\D/g, "");
  const decision = el("#replyDecision").value;
  const products = el("#replyProducts").value.trim();
  const rawPrice = String(el("#replyPrice").value).replace(/\s/g, "").replace(",", ".");
  const price = Math.round(Number(rawPrice));
  const comment = el("#replyComment").value.trim();
  if (clientPhone.length < 8) { flash("Укажите WhatsApp клиента в международном формате."); return; }
  if (!products) { flash("Укажите товар или список товаров из заявки."); return; }
  if (decision === "revised" && (!Number.isFinite(price) || price < 0)) { flash("Для новой цены укажите корректную сумму."); return; }
  const title = decision === "accepted"
    ? "Цена по вашей заявке принята."
    : decision === "revised"
      ? "Продавец предлагает другую цену."
      : "К сожалению, предложенную цену не удалось принять.";
  const priceLine = decision === "revised"
    ? `\nНовая итоговая цена: ${formatMoney(price)}`
    : decision === "accepted" && Number.isFinite(price) && price >= 0 && rawPrice
      ? `\nПодтверждённая итоговая цена: ${formatMoney(price)}`
      : "";
  const message = `Здравствуйте! Ответ по заявке с сайта СтройПрайс.\n\n${title}\nТовары: ${products}${priceLine}${comment ? `\nКомментарий продавца: ${comment}` : ""}\n\nНапишите здесь, чтобы подтвердить заказ или уточнить детали.`;
  window.open(`https://wa.me/${clientPhone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  flash("Ответ сформирован. Проверьте и отправьте его в WhatsApp.");
});

syncReplyDecision();
renderAll();

databaseCall("catalog").then(settings => {
  if (!settings) return;
  if (Array.isArray(settings.items)) catalog = settings.items;
  if (settings.phone) sellerPhone = settings.phone;
  renderAll();
}).catch(() => flash("Общие настройки временно недоступны."));
