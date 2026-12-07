const FAVORITES_KEY = "nabdh-market-favorites-v1";

export function normalizeMarketText(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\\u064B-\\u065F\\u0670\\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\\p{L}\\p{N}\\s]/gu, " ")
    .replace(/\\s+/g, " ")
    .trim();
}

export function filterMarketStores(stores, options = {}) {
  if (!Array.isArray(stores)) return [];
  const {
    query = "",
    category = "all",
    province = "all",
    savedOnly = false,
    favorites = []
  } = options;
  const cleanQuery = normalizeMarketText(query);
  const favoriteSet = new Set(Array.isArray(favorites) ? favorites : []);
  return stores.filter((store) => {
    if (!store || typeof store !== "object") return false;
    const categoryMatches = category === "all" || category === "saved" || store.category === category;
    const provinceMatches = province === "all"
      || store.coverage === "all"
      || store.coverage === "unknown"
      || (store.coverage === "selected" && Array.isArray(store.provinces) && store.provinces.includes(province));
    const searchable = normalizeMarketText([
      store.name, store.type, store.categoryLabel, store.description,
      store.areaLabel, ...(Array.isArray(store.keywords) ? store.keywords : [])
    ].join(" "));
    const queryMatches = !cleanQuery || searchable.includes(cleanQuery);
    const favoriteMatches = !(savedOnly || category === "saved") || favoriteSet.has(store.id);
    return categoryMatches && provinceMatches && queryMatches && favoriteMatches;
  });
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function loadFavorites() {
  try {
    const value = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function initMarket(root = document) {
  const search = root.querySelector("#marketSearch");
  const province = root.querySelector("#marketProvince");
  const filters = root.querySelector("#marketFilters");
  const directory = root.querySelector("#marketDirectory");
  const count = root.querySelector("#marketCount");
  const status = root.querySelector("#marketStatus");
  const updated = root.querySelector("#marketUpdated");
  if (!search || !province || !filters || !directory || !count || !status) return;

  let stores = [];
  let favorites = loadFavorites();
  let activeCategory = "all";
  let storageAvailable = true;

  const persistFavorites = () => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      storageAvailable = true;
    } catch {
      storageAvailable = false;
      status.textContent = "تعذر حفظ المفضلة على هذا الجهاز؛ قد تكون مساحة التخزين غير متاحة.";
    }
  };

  const render = () => {
    const visible = filterMarketStores(stores, {
      query: search.value,
      category: activeCategory,
      province: province.value,
      savedOnly: activeCategory === "saved",
      favorites
    });
    directory.replaceChildren();
    visible.forEach((store) => {
      const card = element("article", "market-card");
      const top = element("div", "market-card-top");
      top.append(element("span", "market-mark", store.short || "IQ"));
      top.append(element("span", "market-type", store.type || "خدمة محلية"));
      const title = element("h2", "", store.name || "جهة عراقية");
      const description = element("p", "market-description", store.description || "");
      const categoryLabel = element("span", "market-category", store.categoryLabel || "خدمات");
      const area = element("div", "market-area");
      const areaIcon = element("span", "market-area-mark", store.coverage === "all" ? "عراق" : store.coverage === "unknown" ? "تحقق" : "محلي");
      const areaCopy = element("span", "", store.areaLabel || "تحقق من منطقة الخدمة في الموقع الرسمي");
      area.append(areaIcon, areaCopy);
      const actions = element("div", "market-actions");
      const link = element("a", "market-open", store.linkLabel || "افتح الموقع الرسمي");
      link.href = store.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      const save = element("button", "market-save", "");
      save.type = "button";
      save.dataset.saveMarket = store.id;
      const active = favorites.includes(store.id);
      save.setAttribute("aria-pressed", String(active));
      save.textContent = active ? "★ محفوظ" : "☆ احفظ";
      save.addEventListener("click", () => {
        favorites = favorites.includes(store.id)
          ? favorites.filter((id) => id !== store.id)
          : [...favorites, store.id];
        persistFavorites();
        render();
        if (storageAvailable) status.textContent = favorites.includes(store.id)
          ? "انحفظ المصدر ضمن مفضلتك على هذا الجهاز."
          : "انشال المصدر من المفضلة.";
      });
      actions.append(link, save);
      card.append(top, title, categoryLabel, description, area, actions);
      directory.append(card);
    });
    count.textContent = visible.length + " من " + stores.length + " دليل";
    if (!visible.length) {
      const empty = element("div", "market-empty", "ما لقينا نتيجة مطابقة. غيّر كلمة البحث أو المحافظة أو التصنيف.");
      directory.append(empty);
    }
  };

  const showFailure = () => {
    directory.replaceChildren(element("div", "market-empty", "تعذر تحميل الدليل حالياً. تأكد من الاتصال بالإنترنت ثم حدّث الصفحة."));
    count.textContent = "تعذر تحميل البيانات";
    status.textContent = "لم يتم تحميل قائمة المتاجر؛ لا توجد نتائج تجريبية معروضة.";
    const retry = element("button", "market-retry", "إعادة المحاولة");
    retry.type = "button";
    retry.addEventListener("click", loadData);
    directory.append(retry);
  };

  const loadData = async () => {
    status.textContent = "جاري تحميل دليل السوق...";
    try {
      const response = await fetch("../data/iraq-market.json", { cache: "no-cache" });
      if (!response.ok) throw new Error("Market directory unavailable");
      const payload = await response.json();
      if (!payload || !Array.isArray(payload.entries)) throw new Error("Invalid market directory");
      stores = payload.entries.filter((entry) =>
        entry && typeof entry.id === "string" &&
        typeof entry.name === "string" &&
        typeof entry.url === "string" && entry.url.startsWith("https://")
      );
      if (!stores.length) throw new Error("No verified directory entries");
      const known = new Set(stores.map((entry) => entry.id));
      favorites = favorites.filter((id) => known.has(id));
      if (updated && payload.updated_on) updated.textContent = "آخر تجميع للدليل: " + payload.updated_on;
      status.textContent = "الدليل جاهز. التوفر والتوصيل قد يختلفان؛ راجع الجهة قبل الطلب.";
      render();
    } catch {
      showFailure();
    }
  };

  search.addEventListener("input", render);
  province.addEventListener("change", render);
  filters.querySelectorAll("[data-market-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.marketFilter || "all";
      filters.querySelectorAll("[data-market-filter]").forEach((item) => {
        const active = item === button;
        item.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  loadData();
}

if (typeof document !== "undefined") initMarket();
