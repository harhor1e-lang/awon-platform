export const HOTLINE_BATCH_SIZE = 18;

export function normalizeHotlineText(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function filterHotlineRecords(records, options = {}) {
  if (!Array.isArray(records)) return [];
  const query = normalizeHotlineText(options.query || "");
  const category = options.category || "all";
  return records.filter((item) => {
    if (!item || typeof item !== "object") return false;
    if (category !== "all" && item.category !== category) return false;
    if (!query) return true;
    const searchable = normalizeHotlineText([item.number, item.title, item.subtitle].join(" "));
    return searchable.includes(query);
  });
}

export function getHotlinePage(records, offset = 0, limit = HOTLINE_BATCH_SIZE) {
  const source = Array.isArray(records) ? records : [];
  const start = Math.max(0, Math.floor(Number(offset) || 0));
  const size = Math.max(1, Math.floor(Number(limit) || HOTLINE_BATCH_SIZE));
  const items = source.slice(start, start + size);
  return {
    items,
    nextOffset: start + items.length,
    remaining: Math.max(0, source.length - start - items.length),
    total: source.length
  };
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const photoMap = {
  military: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=1000&q=82",
  police: "https://images.unsplash.com/photo-1453873531674-2151bcd01707?auto=format&fit=crop&w=1000&q=82",
  ambulance: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=82",
  fire: "https://images.unsplash.com/photo-1599708153386-62bf4f0be7f1?auto=format&fit=crop&w=1000&q=82",
  medical: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=82",
  government: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
  electric: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=82",
  bank: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=1000&q=82",
  telecom: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=82",
  transport: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=82",
  justice: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=82",
  utility: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=82",
  default: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=82"
};

function hotlinePhoto(item) {
  const value = (item.title + " " + item.subtitle).toLowerCase();
  if (/جيش|دفاع|عسكري|وزارة الدفاع|استخبارات.*دفاع/.test(value)) return photoMap.military;
  if (/شرطة|أمن|جريمة|مخابرات|نجدة|عمليات|مكافحة|سيطرة|مرور|حماية|بلاغات/.test(value)) return photoMap.police;
  if (/إطفاء|دفاع مدني/.test(value)) return photoMap.fire;
  if (/إسعاف|صحة|طبي|مستشفى/.test(value)) return photoMap.ambulance;
  if (/مصرف|بنك|دفع|مالي|بطاقة/.test(value)) return photoMap.bank;
  if (/اتصالات|هاتف|إنترنت|شبكة|زين|آسياسيل|كورك/.test(value)) return photoMap.telecom;
  if (/طيران|خطوط جوية|نقل/.test(value)) return photoMap.transport;
  if (/نزاهة|قضاء|محكمة|رقابة|شكاوى/.test(value)) return photoMap.justice;
  if (/كهرباء|طاقة|نفط|غاز/.test(value)) return photoMap.electric;
  if (/وزارة|محافظة|أمانة|حكومة|بلدية|خدمات|مؤسسة/.test(value)) return photoMap.government;
  return photoMap[item.category] || photoMap.default;
}

function initHotlines(root = document) {
  const panel = root.querySelector("#hotlinesSection");
  const close = root.querySelector("#hotlineClose");
  const main = root.querySelector("main");
  const grid = root.querySelector("#hotlineGrid");
  const search = root.querySelector("#hotlineSearch");
  const filters = root.querySelector("#hotlineFilters");
  const count = root.querySelector("#hotlineResultCount");
  if (!panel || !close || !main || !grid || !search || !filters) return;

  const standalone = document.body.dataset.hotlinesStandalone === "true";

  // Keep the overlay outside transformed page sections and the homepage scroll layout.
  if (!standalone && panel.parentElement !== document.body) document.body.append(panel);

  const focusable = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  const icons = { emergency: "✚", security: "⬡", services: "⌂", banks: "▤", telecom: "⌁" };
  let opened = false;
  let previousFocus = null;
  let historyEntry = false;
  let inerted = [];
  let records = [];
  let loadPromise = null;
  let dataLoaded = false;
  let activeCategory = "all";
  let visibleCount = HOTLINE_BATCH_SIZE;
  let imageObserver = null;

  if ("IntersectionObserver" in window) {
    imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const image = entry.target;
        const source = image.dataset.src;
        if (source) {
          image.src = source;
          delete image.dataset.src;
        }
        imageObserver.unobserve(image);
      });
    }, { root: panel, rootMargin: "160px 0px" });
  }

  function setBackgroundInert(active) {
    if (active) {
      inerted = [];
      [
        root.querySelector("header"),
        root.querySelector(".backdrop"),
        root.querySelector(".reading-progress"),
        ...Array.from(main.children).filter((element) => element !== panel)
      ].filter(Boolean).forEach((element) => {
        inerted.push([element, element.inert]);
        element.inert = true;
      });
    } else {
      inerted.forEach(([element, wasInert]) => { element.inert = wasInert; });
      inerted = [];
    }
  }

  function restoreScreen() {
    opened = false;
    panel.classList.remove("is-open");
    panel.hidden = true;
    panel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("hotlines-screen-open");
    setBackgroundInert(false);
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus({ preventScroll: true });
  }

  function openScreen(fromHistory = false) {
    if (opened) return;
    opened = true;
    previousFocus = document.activeElement;
    panel.hidden = false;
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("hotlines-screen-open");
    setBackgroundInert(true);
    if (!fromHistory) {
      try {
        history.pushState({ ...(history.state || {}), nabdhHotlines: true }, "", "#hotlinesSection");
        historyEntry = true;
      } catch {
        historyEntry = false;
      }
    } else {
      historyEntry = Boolean(history.state && history.state.nabdhHotlines);
    }
    close.focus({ preventScroll: true });
    ensureDataLoaded();
  }

  function closeScreen() {
    if (!opened) return;
    restoreScreen();
    if (historyEntry && history.state && history.state.nabdhHotlines) {
      historyEntry = false;
      history.back();
    } else {
      historyEntry = false;
      if (location.hash === "#hotlinesSection") {
        history.replaceState(history.state, "", location.pathname + location.search);
        window.scrollTo(0, 0);
      }
    }
  }

  function updateCount(shown, total) {
    if (count) count.textContent = total
      ? "يعرض " + shown + " من " + total + " رقم. الأرقام الإضافية تُحمّل عند الطلب."
      : "ماكو أرقام تطابق البحث الحالي.";
  }

  function showError() {
    grid.replaceChildren(element("p", "detail-note", "تعذر تحميل دليل الأرقام. تأكد من الاتصال ثم أعد المحاولة."));
    updateCount(0, 0);
    const retry = element("button", "hotline-more", "إعادة تحميل الأرقام");
    retry.type = "button";
    retry.addEventListener("click", () => {
      loadPromise = null;
      ensureDataLoaded();
    });
    grid.append(retry);
  }

  function ensureDataLoaded() {
    if (dataLoaded) {
      render();
      return Promise.resolve();
    }
    if (loadPromise) return loadPromise;
    if (count) count.textContent = "جاري تحميل دليل الأرقام...";
    const dataUrl = standalone ? "../data/iraq-hotlines.json" : "./data/iraq-hotlines.json";
    loadPromise = fetch(dataUrl, { cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("Hotline directory unavailable");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid hotline directory");
        records = data.filter((item) => item && item.number && item.title && item.category);
        dataLoaded = true;
        render();
      })
      .catch(() => {
        loadPromise = null;
        showError();
      });
    return loadPromise;
  }

  function buildCard(item) {
    const card = element("article", "hotline-card");
    const photo = element("img", "hotline-photo");
    photo.alt = "";
    photo.setAttribute("aria-hidden", "true");
    photo.loading = "lazy";
    photo.decoding = "async";
    photo.dataset.src = hotlinePhoto(item);
    photo.addEventListener("error", () => photo.remove(), { once: true });
    if (imageObserver) imageObserver.observe(photo);
    else {
      photo.src = photo.dataset.src;
      delete photo.dataset.src;
    }

    const icon = element("span", "hotline-icon hotline-" + item.category, icons[item.category] || "•");
    icon.setAttribute("aria-hidden", "true");
    const body = element("div", "hotline-card-copy");
    const heading = element("h3", "", item.title);
    const subtitle = element("p", "", item.subtitle || "");
    const number = element("strong", "hotline-number", item.number);
    number.dir = "ltr";
    const verification = element("small", "hotline-verification", item.verification || "");
    const copy = element("button", "hotline-copy", "نسخ الرقم");
    copy.type = "button";
    copy.setAttribute("aria-label", "نسخ الرقم " + item.number);
    copy.addEventListener("click", async () => {
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(item.number);
        copy.textContent = "تم النسخ ✓";
      } catch {
        const textarea = element("textarea");
        textarea.value = item.number;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.append(textarea);
        textarea.select();
        try {
          document.execCommand("copy");
          copy.textContent = "تم النسخ ✓";
        } catch {
          copy.textContent = item.number;
        }
        textarea.remove();
      }
      window.setTimeout(() => { copy.textContent = "نسخ الرقم"; }, 1400);
    });
    body.append(heading, subtitle, number, verification, copy);
    card.append(photo, icon, body);
    return card;
  }

  function loadMore() {
    visibleCount += HOTLINE_BATCH_SIZE;
    render();
  }

  function render() {
    const filteredRows = filterHotlineRecords(records, {
      query: search.value,
      category: activeCategory
    });
    const page = getHotlinePage(filteredRows, 0, visibleCount);
    grid.replaceChildren();
    page.items.forEach((item) => grid.append(buildCard(item)));
    updateCount(page.items.length, page.total);
    if (page.remaining > 0) {
      const more = element("button", "hotline-more",
        "عرض " + Math.min(HOTLINE_BATCH_SIZE, page.remaining) + " رقماً إضافياً · المتبقي " + page.remaining);
      more.type = "button";
      more.addEventListener("click", loadMore);
      grid.append(more);
    } else if (!page.items.length) {
      grid.append(element("p", "detail-note", "ما لقينا رقم مطابق. جرّب كلمة أو تصنيف ثاني."));
    }
  }

  search.addEventListener("input", () => {
    visibleCount = HOTLINE_BATCH_SIZE;
    if (dataLoaded) render();
  });
  filters.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.hotlineCategory || "all";
      filters.querySelectorAll("button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      visibleCount = HOTLINE_BATCH_SIZE;
      if (dataLoaded) render();
    });
  });

  if (standalone) {
    panel.hidden = false;
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    ensureDataLoaded();
    return;
  }

  root.querySelectorAll('a[href="#hotlinesSection"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openScreen();
    });
  });
  close.addEventListener("click", closeScreen);
  window.addEventListener("popstate", (event) => {
    if (opened && !(event.state && event.state.nabdhHotlines)) {
      historyEntry = false;
      restoreScreen();
    } else if (event.state && event.state.nabdhHotlines) {
      openScreen(true);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (!opened) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeScreen();
      return;
    }
    if (event.key === "Tab") {
      const items = Array.from(panel.querySelectorAll(focusable)).filter((item) => item.offsetParent !== null);
      if (!items.length) {
        event.preventDefault();
        close.focus();
        return;
      }
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  panel.hidden = true;
  panel.setAttribute("aria-hidden", "true");
  if (location.hash === "#hotlinesSection") openScreen(true);
}

if (typeof document !== "undefined") initHotlines();
