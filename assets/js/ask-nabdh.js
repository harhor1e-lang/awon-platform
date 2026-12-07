export const GUIDE_ROUTES = [
  {
    id: "transactions",
    category: "الخدمات الحكومية",
    title: "المعاملات والخدمات الحكومية",
    description: "ابدأ بتحديد نوع المعاملة، ثم راجع المتطلبات والرابط المنشور من الجهة المختصة قبل التقديم.",
    quickAnswer: "ابدأ باسم المعاملة والجهة",
    simpleExplanation: "المعاملات مو كلها تمشي من نفس المكان؛ أول شي نحدد الجهة المختصة، وبعدها نراجع متطلبات المعاملة الرسمية قبل التقديم.",
    keywords: ["معاملة", "معاملات", "بطاقة", "مستمسكات", "جواز", "هوية", "استمارة", "بوابة اور", "اور", "خدمة حكومية", "تصديق", "وثيقة", "رخصة", "تسجيل"],
    steps: [
      "حدد اسم المعاملة والجهة التي تصدرها.",
      "راجع المتطلبات والرسوم والمواعيد في موقع الجهة نفسها.",
      "استخدم بوابة أور عندما تكون الخدمة متاحة إلكترونياً."
    ],
    tools: [
      { label: "دليل المواطن الذكي", href: "./citizen-guide.html" },
      { label: "عدة المواطن", href: "./citizen-kit.html" }
    ],
    sources: [
      { label: "بوابة أور للخدمات الحكومية", url: "https://ur.gov.iq/" },
      { label: "الأمانة العامة لمجلس الوزراء", url: "https://cabinet.iq/" }
    ],
    note: "المتطلبات تختلف حسب المعاملة والجهة والمحافظة. لا ترسل رقمك الوطني أو صور مستمسكاتك في هذه الصفحة."
  },
  {
    id: "education",
    category: "التعليم والدراسة",
    title: "الدراسة والمدارس والجامعات",
    description: "رتّب دراستك من أدوات نبض، واعتمد إعلان الوزارة أو الجامعة بخصوص القبول والامتحانات والمناهج.",
    quickAnswer: "اعتمد إعلان المدرسة أو الجامعة",
    simpleExplanation: "إذا سؤالك عن الدراسة، نحدد المرحلة أو الجامعة أولاً، ونستخدم أدوات التنظيم، ثم نراجع الإعلان الرسمي لأن المواعيد والتعليمات ممكن تتغير.",
    keywords: ["تعليم", "مدرسة", "مدارس", "طالب", "طلاب", "دراسة", "مذاكرة", "امتحان", "امتحانات", "معدل", "جامعة", "جامعات", "قبول", "منهج", "كتاب", "سادس", "ثالث متوسط", "بعثة"],
    steps: [
      "حدد إن كان سؤالك عن مدرسة أو جامعة أو تنظيم الدراسة.",
      "استخدم أدوات الجدول وحساب المعدل لتنظيم معلوماتك.",
      "راجع آخر إعلان من الوزارة أو الجامعة؛ لا تعتمد على منشور قديم."
    ],
    tools: [
      { label: "جدول مذاكرتي", href: "./study-week.html" },
      { label: "حاسبة المعدل", href: "./grade-calculator.html" }
    ],
    sources: [
      { label: "وزارة التربية", url: "https://moedu.gov.iq/" },
      { label: "وزارة التعليم العالي والبحث العلمي", url: "https://mohesr.gov.iq/ar/" }
    ],
    note: "مواعيد الامتحانات والقبول تتغير؛ المرجع النهائي هو إعلان الوزارة أو الجامعة المعنية."
  },
  {
    id: "emergency",
    category: "الطوارئ والسلامة",
    title: "الطوارئ وطلب المساعدة",
    description: "للحالة الطارئة الفعلية، استخدم قناة الطوارئ الرسمية فوراً. صفحة نبض تجمع روابط المصدر ولا تستقبل البلاغات.",
    quickAnswer: "للطوارئ الفعلية اتصل 911 فوراً",
    simpleExplanation: "نبض ما تستقبل البلاغات ولا ترسل فرق استجابة؛ دورها توجيهك للمعلومة. إذا أكو خطر أو حالة طارئة الآن، لا تنتظر المساعد واتصل بالطوارئ.",
    keywords: ["911", "طوارئ", "الطوارئ", "نجدة", "شرطة", "حريق", "حادث", "اسعاف", "دفاع مدني", "استغاثة", "بلاغ", "سلامة عامة"],
    steps: [
      "إذا كانت هناك حالة طارئة الآن، اتصل بالرقم الموحد 911.",
      "اذكر موقع الحالة بوضوح واتبع تعليمات الجهة المستجيبة.",
      "للمعلومات العامة وروابط التحذيرات، افتح مركز التنبيهات العراقية."
    ],
    tools: [
      { label: "مركز التنبيهات العراقية", href: "./iraq-alerts.html" }
    ],
    sources: [
      { label: "وزارة الداخلية", url: "https://moi.gov.iq/" },
      { label: "إعلان مشروع رقم الطوارئ 911 — وكالة الأنباء العراقية", url: "https://ina.iq/ar/political/225391--911.html" }
    ],
    note: "نبض العراق لا يتلقى البلاغات ولا يرسل إنذارات حكومية. لا تنتظر رد هذه الصفحة في الحالات الطارئة."
  },
  {
    id: "weather",
    category: "الطقس والظواهر الجوية",
    title: "الطقس والأمطار والغبار",
    description: "تابع النشرة من هيئة الأنواء الجوية، وتحقق من وقت إصدارها والمحافظات المشمولة قبل اتخاذ القرار.",
    quickAnswer: "النشرة الرسمية هي المرجع",
    simpleExplanation: "التوقعات تختلف حسب المحافظة ووقت الإصدار؛ لهذا لازم تشوف آخر نشرة وتقرأ المنطقة المشمولة وتاريخ تحديثها من هيئة الأنواء.",
    keywords: ["طقس", "الطقس", "امطار", "مطر", "غبار", "عاصفة", "حرارة", "برد", "انواء", "زلزال", "مناخ", "توقعات جوية"],
    steps: [
      "افتح موقع هيئة الأنواء الجوية لمراجعة آخر نشرة.",
      "تأكد من تاريخ التحديث واسم المحافظة أو المنطقة.",
      "راجع مركز التنبيهات للوصول إلى مصادر السلامة الرسمية."
    ],
    tools: [
      { label: "مركز التنبيهات العراقية", href: "./iraq-alerts.html" }
    ],
    sources: [
      { label: "الهيئة العامة للأنواء الجوية والرصد الزلزالي", url: "https://met.gov.iq/" }
    ],
    note: "هذه الصفحة لا تعرض توقعات جوية مباشرة ولا تنشئ تحذيرات من عندها."
  },
  {
    id: "health",
    category: "الصحة",
    title: "المعلومات والإعلانات الصحية",
    description: "الوصول إلى بيانات وزارة الصحة والإعلانات الصحية العامة، مع الرجوع إلى الطبيب أو المركز الصحي للحالة الشخصية.",
    quickAnswer: "للمعلومة العامة راجع وزارة الصحة",
    simpleExplanation: "المساعد يوصلك إلى الإعلانات الصحية العامة فقط. أما الأعراض أو العلاج أو قرار استخدام دواء فيحتاج تقييماً من مختص صحي.",
    keywords: ["صحة", "الصحة", "طبي", "طبية", "مستشفى", "مستشفي", "مركز صحي", "دواء", "لقاح", "تطعيم", "مرض", "وباء", "وزارة الصحة"],
    steps: [
      "حدد إن كان المطلوب إعلاناً عاماً أو عنوان مؤسسة صحية.",
      "راجع بيانات وزارة الصحة والدوائر الصحية الرسمية.",
      "للتشخيص أو العلاج الشخصي، تواصل مع مختص صحي."
    ],
    tools: [
      { label: "مركز التنبيهات العراقية", href: "./iraq-alerts.html" }
    ],
    sources: [
      { label: "وزارة الصحة العراقية", url: "https://moh.gov.iq/" }
    ],
    note: "المساعد لا يشخّص الأمراض ولا يصف الأدوية؛ المعلومات الصحية الشخصية تحتاج إلى مختص."
  },
  {
    id: "electricity",
    category: "الكهرباء والخدمات",
    title: "الكهرباء والخدمات العامة",
    description: "توجه إلى الإعلانات الرسمية للوزارة، وتأكد من المنطقة ووقت صدور البيان.",
    quickAnswer: "تأكد من المحافظة ووقت الإعلان",
    simpleExplanation: "إعلانات الكهرباء ممكن تخص منطقة محددة أو فترة محددة؛ لذلك قارن اسم المنطقة والتاريخ قبل اعتبار الإعلان متعلقاً بخدمتك.",
    keywords: ["كهرباء", "كهربه", "قطع", "انقطاع", "مولدة", "مولدات", "فاتورة", "فاتوره", "وزارة الكهرباء", "تجهيز الطاقة"],
    steps: [
      "حدد المحافظة أو المنطقة المتأثرة.",
      "راجع إعلان وزارة الكهرباء أو الجهة الخدمية المحلية.",
      "تأكد أن البيان حديث ويخص منطقتك."
    ],
    tools: [
      { label: "مركز التنبيهات العراقية", href: "./iraq-alerts.html" }
    ],
    sources: [
      { label: "وزارة الكهرباء", url: "https://moelc.gov.iq/" },
      { label: "بوابة أور", url: "https://ur.gov.iq/" }
    ],
    note: "لا تعرض نبض بيانات انقطاع مباشرة؛ تفاصيل التجهيز المحلية يجب أن تصدر من الجهة المختصة."
  },
  {
    id: "transport",
    category: "النقل والتنقل",
    title: "النقل والمطارات والطرق",
    description: "استخدم خريطة العراق للمكان، وموقع وزارة النقل للإعلانات المتعلقة بالمؤسسات والخدمات.",
    quickAnswer: "افحص المكان ثم راجع جهة النقل",
    simpleExplanation: "الخريطة تساعدك على استكشاف المواقع المدرجة، لكنها لا تعرض ازدحاماً أو إغلاقات لحظية. راجع الجهة المشغلة قبل السفر.",
    keywords: ["نقل", "مطار", "مطارات", "ميناء", "موانئ", "طريق", "طرق", "مرور", "ازدحام", "سفر", "تذاكر", "قطار", "حافلة"],
    steps: [
      "حدد المدينة أو وسيلة النقل المقصودة.",
      "افتح خريطة العراق لاستكشاف المواقع المتاحة.",
      "راجع إعلان وزارة النقل أو الجهة المشغلة قبل السفر."
    ],
    tools: [
      { label: "خريطة العراق", href: "./iraq-navigation.html" }
    ],
    sources: [
      { label: "وزارة النقل", url: "https://www.motrans.gov.iq/" }
    ],
    note: "لا تتوفر في هذه النسخة بيانات ازدحام أو إغلاق طرق لحظية."
  },
  {
    id: "work-finance",
    category: "العمل والمال",
    title: "العمل والرعاية والشؤون المالية",
    description: "توجه إلى الوزارة أو المؤسسة المختصة، ولا تعتمد على وعود التعيين أو الرواتب أو القروض من صفحات غير رسمية.",
    quickAnswer: "ابدأ بالمؤسسة الرسمية",
    simpleExplanation: "فرص العمل والرعاية والخدمات المصرفية لها شروط مختلفة. تأكد من الإعلان والجهة والرابط الرسمي ولا ترسل بياناتك لصفحات مجهولة.",
    keywords: ["وظيفة", "وظائف", "عمل", "تعيين", "تعيينات", "راتب", "رواتب", "رعاية", "حماية اجتماعية", "ضمان", "مصرف", "بنك", "دولار", "دينار", "صرف", "قرض", "تمويل", "ميزانية"],
    steps: [
      "حدد إذا كان سؤالك عن العمل أو الرعاية أو المصارف.",
      "راجع الجهة الرسمية لمعرفة الشروط والتقديم والمواعيد.",
      "تحقق من أي إعلان أو رابط قبل إرسال بياناتك."
    ],
    tools: [
      { label: "ميزانية البيت", href: "./house-budget.html" }
    ],
    sources: [
      { label: "وزارة العمل والشؤون الاجتماعية", url: "https://molsa.gov.iq/" },
      { label: "البنك المركزي العراقي", url: "https://cbi.iq/" }
    ],
    note: "لا يعرض المساعد أسعار صرف أو فرص عمل مباشرة، ولا يضمن القبول في أي خدمة."
  },
  {
    id: "places",
    category: "المحافظات والأماكن",
    title: "المحافظات والأماكن والمعالم",
    description: "اكتشف المحافظات والمواقع المسجلة في خريطة نبض، ثم راجع الجهة المحلية لمعرفة التفاصيل المتغيرة.",
    quickAnswer: "اختر المحافظة أو اسم المكان",
    simpleExplanation: "الخريطة تعرض المواقع المتاحة في بيانات نبض، وقد لا تشمل كل الأماكن. اكتب المحافظة أو اسم الموقع حتى توصل إلى النتيجة الأقرب.",
    keywords: ["خريطة", "مكان", "اماكن", "محافظة", "محافظات", "مدينة", "مدن", "قريب", "قريب مني", "موقع", "شارع", "معلم", "سياحة", "وجهة", "العراق"],
    steps: [
      "اختر المحافظة أو اكتب اسم المكان في خريطة العراق.",
      "افتح بطاقة المكان لمراجعة المعلومات المتاحة ومصدرها.",
      "لا تعتبر القائمة كاملة؛ بعض الأماكن قد لا تكون مدرجة بعد."
    ],
    tools: [
      { label: "خريطة العراق", href: "./iraq-navigation.html" },
      { label: "دليل المواطن الذكي", href: "./citizen-guide.html" }
    ],
    sources: [
      { label: "وزارة الثقافة والسياحة والآثار", url: "https://www.mocul.gov.iq/" },
      { label: "وزارة النقل", url: "https://www.motrans.gov.iq/" }
    ],
    note: "لا يطلب المساعد موقعك الجغرافي. البحث عن الأماكن القريبة يحتاج إدخال المحافظة أو مشاركة الموقع بشكل منفصل."
  },
  {
    id: "culture",
    category: "الثقافة والتراث",
    title: "الثقافة والتراث العراقي",
    description: "ابدأ بمصادر الجهات الثقافية الرسمية، واستكشف خريطة المحافظات لاكتشاف المواقع المدرجة.",
    quickAnswer: "ابدأ بنوع التراث أو المكان",
    simpleExplanation: "المعلومات الثقافية تشمل آثاراً ومتاحف وفعاليات، لكن التغطية مو كاملة بعد؛ لذلك نستخدم مصادر الجهات الثقافية ونراجع تفاصيل كل موقع.",
    keywords: ["ثقافة", "تراث", "اثار", "آثار", "متحف", "مهرجان", "مكتبة", "شعر", "فنون", "تاريخ", "حضارة"],
    steps: [
      "حدد نوع المحتوى الثقافي أو المكان الذي تبحث عنه.",
      "راجع الإعلانات والمعلومات المنشورة من الجهات المعنية.",
      "افتح خريطة العراق لاستكشاف المواقع المتاحة."
    ],
    tools: [
      { label: "خريطة العراق", href: "./iraq-navigation.html" }
    ],
    sources: [
      { label: "وزارة الثقافة والسياحة والآثار", url: "https://www.mocul.gov.iq/" }
    ],
    note: "المحتوى الثقافي يتوسع تدريجياً، وقد لا تكون كل المواقع أو الفعاليات مدرجة."
  }
];

export function normalizeArabic(value) {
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

export function rankGuides(input) {
  const query = normalizeArabic(input);
  if (query.length < 2) return [];
  const tokens = new Set(query.split(" "));
  return GUIDE_ROUTES
    .map((route, index) => {
      const matches = route.keywords.filter((word) => {
        const keyword = normalizeArabic(word);
        if (!keyword) return false;
        if (keyword.includes(" ")) return query.includes(keyword);
        if (keyword.length <= 3) return tokens.has(keyword);
        return tokens.has(keyword) || query.includes(keyword);
      });
      const score = matches.reduce((total, word) => {
        const keyword = normalizeArabic(word);
        return total + (keyword.includes(" ") ? 4 : 2);
      }, 0);
      return { ...route, matches: matches.slice(0, 4), score, _index: index };
    })
    .filter((route) => route.score > 0)
    .sort((a, b) => b.score - a.score || a._index - b._index)
    .slice(0, 3)
    .map(({ _index, ...route }) => route);
}

function buildElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderGuides(query, routes, target) {
  target.replaceChildren();
  const heading = buildElement("h2", "ask-results-heading",
    routes.length ? "هاي أقرب المسارات لسؤالك" : "ما حصلت مسار مطابق بعد");
  target.append(heading);
  if (!routes.length) {
    const message = buildElement("p", "ask-empty-copy",
      "جرّب كلمات أوضح مثل: معاملة، جامعة، طقس، طوارئ، كهرباء، خريطة. أو افتح دليل المصادر العام.");
    const link = buildElement("a", "ask-source-link", "افتح دليل المصادر الرسمية ↗");
    link.href = "../#sources";
    target.append(message, link);
    return;
  }

  target.append(buildElement("p", "ask-query-note", "سؤالك: " + query));
  for (const route of routes) {
    const card = buildElement("article", "ask-result-card");
    const meta = buildElement("span", "ask-result-category", route.category);
    const title = buildElement("h3", "", route.title);
    const quickTitle = buildElement("h4", "ask-level-title", "الجواب السريع");
    const quickAnswer = buildElement("p", "ask-quick-answer", route.quickAnswer);
    const simpleTitle = buildElement("h4", "ask-level-title", "شرح مبسّط");
    const simpleExplanation = buildElement("p", "ask-simple-answer", route.simpleExplanation);
    const detailTitle = buildElement("h4", "ask-level-title", "التفاصيل والخطوات");
    const steps = buildElement("ol", "ask-steps");
    for (const step of route.steps) steps.append(buildElement("li", "", step));
    card.append(meta, title, quickTitle, quickAnswer, simpleTitle, simpleExplanation, detailTitle, steps);

    if (route.tools?.length) {
      card.append(buildElement("h4", "ask-link-heading", "أدوات داخل نبض العراق"));
      const toolLinks = buildElement("div", "ask-links");
      for (const tool of route.tools) {
        const link = buildElement("a", "ask-internal-link", tool.label + " ↗");
        link.href = tool.href;
        toolLinks.append(link);
      }
      card.append(toolLinks);
    }
    if (route.sources?.length) {
      card.append(buildElement("h4", "ask-link-heading", "المصادر والجهات الرسمية"));
      const sourceLinks = buildElement("div", "ask-links");
      for (const source of route.sources) {
        const link = buildElement("a", "ask-external-link", source.label + " ↗");
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        sourceLinks.append(link);
      }
      card.append(sourceLinks);
    }
card.append(buildElement("p", "ask-source-date-note", "تاريخ النشر وآخر تحديث يظهران في صفحة الجهة الأصلية؛ راجعهما هناك قبل الاعتماد على المعلومة."));
    if (route.note) card.append(buildElement("p", "ask-note", route.note));
    target.append(card);
  }
}

export function initAskNabdh(root = document) {
  const form = root.querySelector("#askForm");
  const input = root.querySelector("#questionInput");
  const results = root.querySelector("#answerResults");
  const clearButton = root.querySelector("#clearQuestion");
  if (!form || !input || !results || !clearButton) return;

  const run = (question) => {
    const cleanQuestion = String(question || "").trim();
    if (!cleanQuestion) {
      input.focus();
      return;
    }
    renderGuides(cleanQuestion, rankGuides(cleanQuestion), results);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run(input.value);
  });
  root.querySelectorAll("[data-ask-question]").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.askQuestion || "";
      run(input.value);
    });
  });
  clearButton.addEventListener("click", () => {
    input.value = "";
    results.replaceChildren();
    results.append(buildElement("p", "ask-initial-copy",
      "اكتب سؤالك بكلمات بسيطة، ونرتّب لك المسار الأقرب والمصادر التي تراجَعها."));
    input.focus();
  });
}

if (typeof document !== "undefined") initAskNabdh();
