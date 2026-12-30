/* بيانات الموقع: كل ما يعدّله صاحب العيادة من لوحة التحكم موجود هنا.
   لوحة التحكم تحفظ نسخة معدّلة، والصفحة تقرأها بدل القيم الافتراضية. */
(function () {
  const SELLER = "201060260204"; // واتساب مصمم الموقع، لصاحب العيادة اللي عجبه النموذج (بالصيغة الدولية من غير +). فاضي = الزرار مش بيظهر
  const DEFAULTS = {
    phone: "01000000000",          // رقم الاتصال كما يظهر للمرضى
    whatsapp: "201000000000",       // رقم واتساب بالصيغة الدولية بدون +
    address: "المنطقة المركزية، دمياط الجديدة",
    addressNote: "الدور الثاني، فوق الصيدلية. يوجد مصعد ومكان لركن السيارات أمام المبنى.",
    mapQuery: "دمياط الجديدة المنطقة المركزية",
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=%D8%AF%D9%85%D9%8A%D8%A7%D8%B7+%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9",
    hours: "من ١٢ ظهرًا حتى ١٠ مساءً",
    services: [
      { group: "العلاج", items: [
        { id: "exam", icon: "scan", name: "كشف شامل وأشعة رقمية", desc: "فحص كامل للأسنان واللثة مع أشعة تشاهدها على الشاشة.", sessions: "زيارة واحدة، ٢٠ دقيقة", price: 600, unit: "يُخصم من التكلفة عند بدء العلاج" },
        { id: "clean", icon: "clean", name: "تنظيف وإزالة الجير", desc: "تنظيف بالموجات فوق الصوتية وتلميع، يقلل نزيف اللثة ورائحة الفم.", sessions: "جلسة واحدة", price: 1200, unit: "" },
        { id: "fill", icon: "fill", name: "حشو تجميلي", desc: "حشو بلون السن الطبيعي لعلاج التسوس الصغير والمتوسط.", sessions: "جلسة واحدة", price: 1800, unit: "للسن الواحد" },
        { id: "root", icon: "root", name: "علاج العصب", desc: "علاج الجذور بالأجهزة الدوارة لإنهاء الألم والحفاظ على الضرس.", sessions: "جلسة أو جلستان", price: 5250, unit: "للضرس الواحد" },
        { id: "pull", icon: "pull", name: "خلع بسيط", desc: "خلع سن أو ضرس تحت التخدير الموضعي.", sessions: "جلسة واحدة", price: 1050, unit: "" },
        { id: "wisdom", icon: "pull", name: "خلع ضرس العقل جراحيًا", desc: "للضرس المطمور أو المائل، مع متابعة في اليوم التالي.", sessions: "جلسة واحدة، نحو ساعة", price: 4500, unit: "" }
      ]},
      { group: "التجميل", items: [
        { id: "whiten", icon: "shine", name: "تبييض بالليزر", desc: "جلسة داخل العيادة تفتّح لون الأسنان عدة درجات.", sessions: "جلسة واحدة، ساعة", price: 7500, unit: "للفكين" },
        { id: "veneer", icon: "veneer", name: "قشور إيماكس (فينير)", desc: "قشرة رقيقة تُلصق على واجهة السن لتعديل الشكل واللون.", sessions: "ثلاث جلسات", price: 12750, unit: "للسن الواحد" },
        { id: "crown", icon: "crown", name: "تاج زيركون", desc: "تاج بمظهر طبيعي يتحمل المضغ، ويحمي الضرس بعد علاج العصب.", sessions: "جلستان", price: 9750, unit: "للسن الواحد" },
        { id: "smile", icon: "smile", name: "تصميم الابتسامة", desc: "خطة متكاملة نعرضها عليك على صورة لوجهك قبل البدء.", sessions: "حسب الحالة", price: null, unit: "" }
      ]},
      { group: "التقويم والزراعة", items: [
        { id: "braces", icon: "brace", name: "تقويم معدني", desc: "لترتيب الأسنان المزدحمة أو المتباعدة.", sessions: "من سنة إلى سنة ونصف، زيارة شهرية", price: 52500, unit: "للعلاج كاملًا، مع إمكانية التقسيط" },
        { id: "aligner", icon: "aligner", name: "تقويم شفاف", desc: "قوالب شفافة تُستبدل كل أسبوعين وتُنزع وقت الأكل.", sessions: "حسب الحالة", price: null, unit: "مع إمكانية التقسيط" },
        { id: "implant", icon: "implant", name: "زراعة سن", desc: "دعامة من التيتانيوم وتاج، بديل ثابت للسن المفقود.", sessions: "من ٣ إلى ٦ أشهر", price: 37500, unit: "للسن الواحد، مع إمكانية التقسيط" }
      ]},
      { group: "أسنان الأطفال", items: [
        { id: "kid", icon: "kid", name: "الزيارة الأولى للطفل", desc: "كشف هادئ نتعرف فيه على الطفل دون أدوات تخيفه.", sessions: "٢٠ دقيقة", price: 525, unit: "" },
        { id: "fluoride", icon: "shield", name: "فلورايد وسد الشقوق", desc: "طبقة واقية تحمي أسنان الطفل من التسوس.", sessions: "جلسة واحدة", price: 900, unit: "" },
        { id: "kidfill", icon: "fill", name: "حشو الأسنان اللبنية", desc: "حشو مناسب للأسنان اللبنية.", sessions: "جلسة واحدة", price: 1050, unit: "للسن الواحد" }
      ]}
    ],
    // تُضاف من لوحة التحكم: نص التقييم كما هو على جوجل، واسم صاحبه، وعدد النجوم
    reviews: [],
    rating: null,        // مثال: 4.9
    reviewCount: null,   // مثال: 267
    // تقييم العيادة على فيزيتا (اختياري)
    vezeetaRating: null,
    vezeetaCount: null,
    vezeetaUrl: "https://www.vezeeta.com/ar",
    // رابط فيديو يوتيوب تعريفي بالطبيب (اختياري)
    videoUrl: "",
    installments: "على التقويم والزراعة والتيجان، حتى ١٢ شهرًا",
    // حالات قبل وبعد: before و after صور ترفعها العيادة. بدون صور يظهر رسم توضيحي (art)
    cases: [
      { title: "تبييض الأسنان", note: "جلسة واحدة داخل العيادة", art: "whiten", before: "", after: "" },
      { title: "قشور إيماكس للأسنان الأمامية", note: "جلستان خلال أسبوع", art: "veneer", before: "", after: "" },
      { title: "تقويم شفاف", note: "١٤ شهرًا", art: "align", before: "", after: "" }
    ],
    // صور توضيحية من Unsplash (رخصة مجانية). تُستبدل من لوحة التحكم بصور العيادة الحقيقية
    gallery: [
      { src: "https://images.unsplash.com/photo-1762625570087-6d98fca29531?auto=format&fit=crop&w=1400&q=75", caption: "الاستقبال وصالة الانتظار", sample: true },
      { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=75", caption: "غرفة الكشف", sample: true },
      { src: "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1400&q=75", caption: "مراجعة الأشعة الرقمية مع المريض", sample: true },
      { src: "https://images.unsplash.com/photo-1728342057953-94bfad8f0e7e?auto=format&fit=crop&w=1400&q=75", caption: "كرسي العلاج", sample: true },
      { src: "https://images.unsplash.com/photo-1606811856475-5e6fcdc6e509?auto=format&fit=crop&w=1400&q=75", caption: "أدوات معقمة لكل مريض", sample: true },
      { src: "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&w=1400&q=75", caption: "شرح خطة العلاج على نموذج", sample: true }
    ]
  };

  /* ---------- العيادة المختارة من اللينك (‎?c=slug، والبيانات في clinics.js) ----------
     بدون ‎?c، أو لو الـ slug غير موجود، CLINIC = null ويبقى كل شيء باسم لُجين */
  const query = new URLSearchParams(location.search), param = query.get("c");
  const base = findClinic(param), slug = base && base.slug;
  /* الإنجليزي: ‎?c=slug&lang=en، والنصوص في en.js (تحمّله صفحة الموقع فقط، فلوحة التحكم عربي دائمًا).
     T("النص العربي", قيم...) ترجع النص بلغة الصفحة، و{0} مكان القيمة */
  const hasEn = !!(base && window.EN && EN.clinics[slug]), en = hasEn && query.get("lang") === "en";
  const CLINIC = en ? toEnglish(base) : base;
  if (en) Object.assign(document.documentElement, { lang: "en", dir: "ltr" });
  window.LANG = en ? "en" : "ar";
  window.T = (s, ...v) => {
    if (en && s && EN.ui[s] == null) console.warn("en.js: نص ناقص: " + s);
    return ((en && EN.ui[s]) || s).replace(/\{(\d)\}/g, (_, i) => v[i]);
  };
  if (param && !CLINIC) console.warn("clinics.js: لا توجد عيادة بهذا الاسم: " + param);
  if (CLINIC) {
    const c = CLINIC, wa = String(c.whatsapp || c.phone).replace(/\D/g, "");
    const place = (x, sep) => !x.address ? x.city : x.address.includes(x.city) ? x.address : x.address + sep + x.city;
    const address = place(c, en ? ", " : "، ");
    const mapQuery = base.mapQuery || base.name + "، " + place(base, "، "); // نفس المكان على الخريطة في اللغتين
    Object.assign(DEFAULTS, {
      phone: c.phone,
      whatsapp: wa[0] === "0" ? "2" + wa : wa,
      address, mapQuery,
      addressNote: c.addressNote || "",
      googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery)
    });
  }

  // عيادة حقيقية: لا أسعار ولا مواعيد ولا تقسيط إلا ما تضيفه العيادة بنفسها
  const REAL = !!(CLINIC && CLINIC.facts);
  if (REAL) {
    DEFAULTS.hours = ""; DEFAULTS.installments = "";
    DEFAULTS.services = [{ group: T("الخدمات"), items: CLINIC.services.map(([icon, name, desc], i) => ({ id: "s" + i, icon, name, desc, sessions: "", price: null, unit: "" })) }];
    if (en) DEFAULTS.services[0].items.forEach((s, i) => { s.ar = base.services[i][1]; }); // الاسم الذي يُحفظ في لوحة التحكم
    if (CLINIC.rating) [DEFAULTS.rating, DEFAULTS.reviewCount] = CLINIC.rating;
    if (CLINIC.shots) DEFAULTS.gallery = CLINIC.shots.map(([src, caption, w, h]) => ({ src, caption, w, h }));
    document.documentElement.classList.add("real", "s-" + (CLINIC.style || "deep"));
    const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex"; document.head.append(m);
  }

  // لكل عيادة مساحة حفظ منفصلة، فتعديلات عيادة لا تظهر عند غيرها
  const PREFIX = CLINIC ? "clinic-" + slug : "lujain";
  const KEY = PREFIX + "-content-v1", STATS = PREFIX + "-stats-v1";
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const saved = read(KEY);
  if (REAL && saved && (saved.gallery || []).some(g => g.sample)) delete saved.gallery; // نسخة محفوظة قبل إضافة صور العيادة
  if (en && saved) { // ما كتبته العيادة في اللوحة عربي: نأخذ منه الأرقام والصور والروابط، ويبقى النص من en.js
    ["services", "address", "addressNote", "hours", "installments"].forEach(k => delete saved[k]);
    const cap = Object.fromEntries((DEFAULTS.gallery || []).map(g => [g.src, g.caption]));
    if (saved.gallery) saved.gallery = saved.gallery.map(g => ({ ...g, caption: cap[g.src] || "" }));
    if (saved.cases) saved.cases = saved.cases.map((x, i) => ({ ...x, title: T("الحالة {0}", i + 1), note: "" }));
  }
  const site = Object.assign({}, DEFAULTS, saved || {});

  /* حالات قبل وبعد (#results): حالات العيادة المرفوعة من اللوحة. وقبل أن ترفعها، صور أشخاص بالذكاء الاصطناعي من photos/cases
     ومكتوب على كل صورة إنها توضيحية: مصريون في العربي وأجانب في الإنجليزي، وعلاجات تعلن عنها العيادة فقط (services ثم needs).
     at: مكان الخط أول ما تفتح الحالة، من عرض الصورة، حتى تظهر المشكلة في ناحية «قبل» */
  const sampleCases = () => {
    const info = {
      veneer: ["فينير", "شكل ولون جديدان للأسنان الأمامية", 46, 55], shine: ["تبييض الأسنان", "لون أفتح لأسنانك الطبيعية", 47, 53],
      ortho: ["تقويم الأسنان", "أسنان مرتبة بعد التزاحم", 46, 53], implant: ["زراعة الأسنان", "سن ثابت مكان السن المفقود", 52, 50],
      crown: ["تركيبات الأسنان", "سن مكسور يستعيد شكله", 44, 54], clean: ["تنظيف الأسنان", "إزالة الجير والتصبغات", 47, 53]
    };
    const kinds = { veneer: "veneer", shine: "shine", brace: "ortho", aligner: "ortho", implant: "implant", crown: "crown", clean: "clean" };
    const more = { cosmetic: ["veneer", "تجميل الأسنان"], ortho: ["ortho", "تقويم الأسنان"], implant: ["implant", "زراعة الأسنان"] };
    const found = {}, add = (k, svc) => { if (k) found[k] = found[k] || svc; };
    base.services.forEach(([icon, name]) => add(kinds[icon] || (/تركيبات/.test(name) && "crown"), name));
    (base.needs || []).forEach(n => more[n] && add(...more[n]));
    return Object.entries(found).slice(0, 3).map(([k, svc]) => {
      const [title, note, ar, ltr] = info[k], src = `photos/cases/${en ? "en" : "ar"}-${k}`;
      const name = k === "veneer" && !/فينير|عدسات|قشور/.test(svc) ? "تجميل الأسنان" : title;
      return { ai: true, title: T(name), note: T(note), svc, at: en ? ltr : ar, thumb: src + ".webp", before: src + "-before.webp", after: src + "-after.webp" };
    });
  };
  const own = (site.cases || []).filter(x => x.before && x.after);
  window.CASES = !REAL ? site.cases || [] : own.length ? own : sampleCases();

  window.CLINIC = CLINIC;
  window.REAL = REAL;
  window.SITE = site;
  window.SITE_DEFAULTS = DEFAULTS;
  window.SITE_KEY = KEY;
  window.SITE_STATS_KEY = STATS;
  window.saveSite = data => { try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; } };
  window.resetSite = () => { try { localStorage.removeItem(KEY); } catch (e) {} };
  window.priceOf = id => { for (const g of site.services) for (const s of g.items) if (s.id === id) return s.price; return null; };
  window.fmt = n => Number(n).toLocaleString(en ? "en-US" : "ar-EG");

  // عدّاد بسيط للزيارات وطلبات الحجز، يُخزَّن حسب اليوم
  window.track = type => {
    try {
      const st = read(STATS) || {}, d = new Date(), day = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      st[day] = st[day] || {}; st[day][type] = (st[day][type] || 0) + 1;
      localStorage.setItem(STATS, JSON.stringify(st));
    } catch (e) {}
  };
  window.readStats = () => read(STATS) || {};

  // طلبات المرضى المرسلة من هذا المتصفح، وتعرضها لوحة تحكم العيادة نفسها (العيادات الحقيقية فقط)
  const REQ = PREFIX + "-requests-v1";
  window.REQ_KEY = REQ;
  window.readRequests = () => read(REQ) || [];
  window.saveRequests = list => { try { localStorage.setItem(REQ, JSON.stringify(list.slice(0, 50))); } catch (e) {} };
  window.addRequest = r => { // الضغط مرتين على نفس الطلب لا يكرره
    const same = x => x.st === "new" && Date.now() - x.t < 6e5 && x.src === r.src && x.tooth === r.tooth && x.service === r.service;
    saveRequests([{ ...r, t: Date.now(), id: "r" + Date.now(), st: "new" }, ...readRequests().filter(x => !same(x))]);
  };

  /* ---------- لون العيادة ونصوصها ---------- */
  if (CLINIC) {
    // درجة الإضاءة ثابتة لكل متغير، فيبقى النص مقروءًا مهما كان اللون
    const hex = /^#[0-9a-f]{6}$/i.test(CLINIC.color || "") ? CLINIC.color : null;
    const tone = (l, max) => `oklch(from ${hex} ${l} ${max ? `min(c, ${max})` : "c"} h)`;
    const st = document.createElement("style");
    // الصفحة مخفية حتى تنتهي applyClinic، حتى لا يظهر اسم لُجين لحظة التحميل
    st.textContent = "html:not(.clinic-ready) body{visibility:hidden}" + (hex ? `:root{
--deep:light-dark(${tone(.32, .08)},${tone(.22, .05)});--deep2:light-dark(${tone(.4, .09)},${tone(.3, .07)});
--mint:light-dark(${tone(.94, .03)},${tone(.31, .05)});--blue:light-dark(${tone(.47)},${tone(.76, .14)});--blueink:light-dark(#fff,${tone(.2, .05)});
--blue2:light-dark(${tone(.94, .04)},${tone(.3, .07)});--chart:${tone(.52)};
--glow:${tone(.48, .1)};--glow2:${tone(.38, .08)};--ph1:${tone(.49, .1)};--ph2:${tone(.32, .08)};--ph3:${tone(.25, .06)};
--bar:${tone(.22, .05)};--footbg:${tone(.24, .05)};--on1:${tone(.6)};--on2:${tone(.47)}${REAL ? `;--bg:light-dark(${tone(.975, .006)},${tone(.17, .018)});--paper:light-dark(#fff,${tone(.225, .022)});--ink:light-dark(${tone(.27, .035)},${tone(.94, .01)});--soft:light-dark(${tone(.5, .03)},${tone(.76, .025)});--line:light-dark(${tone(.91, .015)},${tone(.34, .03)})` : ""}}` : "")
      // العيادات الحقيقية فاتحة دائمًا: وضع الجهاز الغامق كان يصبغ الصفحة كلها بدرجة غامقة من لون العيادة
      + (REAL ? "html.real{color-scheme:light!important}" + `:root{--gold:${CLINIC.style === "luxe" || !hex ? "#ecc974" : tone(.86, .07)}}` : "");
    document.head.append(st);
  }

  // تُستدعى أول سكربت كل صفحة. النص الأصلي في الـ HTML هو نص لُجين، ولا يُلمس بدون عيادة
  window.applyClinic = () => {
    if (!CLINIC) return;
    const c = CLINIC, all = s => document.querySelectorAll(s);
    const texts = {
      name: c.name, tagline: c.tagline, full: c.full,
      initial: c.name.replace(/^(عيادات|عيادة|مركز|مجمع)\s+/, "").replace(/^(د\.|دكتورة?)\s*/, "")[0] || c.name[0],
      why: "لماذا نحن",
      hero: "علاج وتجميل الأسنان في " + c.city,
      videoTitle: "تعرّف على المكان قبل زيارتك الأولى",
      videoText: "دقيقتان ونصف نشرح فيها كيف نستقبل المريض، وكيف نخطط للعلاج معه.",
      where: "تجدنا في " + c.city + "، والاتجاهات على خرائط جوجل بضغطة واحدة.",
      about: "رعاية متكاملة للأسنان في " + c.city + ": العلاج والتجميل والتقويم والزراعة وطب أسنان الأطفال.",
      copyright: "© ٢٠٢٦ " + c.full,
      pageTitle: c.full, adminTitle: "لوحة تحكم " + c.name, account: "حساب الإدارة"
    };
    if (REAL) {
      Object.assign(texts, { hero: c.hero || texts.hero, about: "" }); // التعريف في الهيرو، فلا يتكرر في الفوتر
      if (en) texts.copyright = "© 2026 " + c.full;
      const real = {
        demo: T("تصوّر مقترح، وليس الموقع الرسمي"),
        bookNote: T("يتأكد موعدك بعد ردنا عليك على واتساب."),
        kick: c.facts[0].join(" "), lede: c.intro,
        services: T("اختر العلاج وشاهد خطواته على الفك."),
        servicesTitle: c.servicesTitle || T("الخدمات"), servicesNav: T("العلاجات"), servicesNote: T("رسم مبسّط للتوضيح، ويحدد الطبيب خطوات علاجك بعد الكشف."),
        gallery: "",
        reviews: "",
        casesTitle: T("قبل العلاج وبعده"), casesHint: T("اسحب الخط على الصورة وشاهد الفرق."),
        book: T("اكتب اسمك وما تحتاجه واليوم الذي يناسبك، وأرسلها لنا على واتساب. أو اتصل بنا مباشرة."),
        base: T(`تصوّر مقترح للعرض وليس الموقع الرسمي. المعلومات والصور من ${c.fb ? "صفحة المركز على فيسبوك وخرائط جوجل" : "صفحة العيادة على خرائط جوجل"}.`) + (CASES.some(x => x.ai) ? " " + T("صور «قبل وبعد» توضيحية.") : "")
      };
      all("[data-real]").forEach(e => { e.textContent = real[e.dataset.real] ?? ""; });
      const bar = document.querySelector(".demobar .wrap");
      if (bar && SELLER) bar.insertAdjacentHTML("beforeend", `<a class="own" target="_blank" rel="noopener" href="https://wa.me/${SELLER}?text=${encodeURIComponent(T("السلام عليكم، شفت نموذج موقع {0} وعايز أعرف التفاصيل.", c.name))}"><span class="lg">${T("عايز الموقع ده لعيادتك؟")}</span><span class="sht">${T("عايز الموقع؟")}</span></a>`);
      const f = document.getElementById("facts");
      if (f) {
        f.hidden = false;
        const main = [c.city, c.address || "", c.phone];
        f.querySelector(".brs").innerHTML = [main, ...(c.branches || [])].map(([n, a, p]) => `<li><b>${n}</b><span>${a}</span><a href="tel:+2${p}" dir="ltr">${p}</a></li>`).join("");
        document.querySelector(".book .side").append(f.querySelector(".brs"));
        // ترتيب واحد لكل العيادات: الصور، من نحن، قبل وبعد، العلاجات، المراجعات، ثم الحجز ومعه العنوان والخريطة
        const end = document.getElementById("book");
        ["gallery", "facts", "results", "services", "reviews"].forEach(id => end.before(document.getElementById(id)));
        all('a[href="#where"]').forEach(a => { a.href = "#book"; });
        // قسم بلا محتوى حقيقي لا يظهر، ويعود وحده عندما تضيف العيادة محتواه من لوحة التحكم
        const real = {
          gallery: site.gallery.some(g => !g.sample),
          results: CASES.length,
          reviews: site.reviews.length || site.rating || c.score
        };
        for (const id in real) if (!real[id]) {
          document.getElementById(id).hidden = true;
          all('a[href="#' + id + '"]').forEach(a => { (a.closest("li") || a).hidden = true; });
        }
      }
    }
    if (c.logo) all("a.brand svg,a.logo svg").forEach(s => { const i = new Image(); i.src = c.logo; i.alt = ""; i.className = "clogo"; s.replaceWith(i); });
    all("[data-clinic]").forEach(e => { const t = texts[e.dataset.clinic]; e.textContent = t; if (!t) e.style.display = "none"; });
    all("a.brand,a.logo").forEach(a => { a.setAttribute("aria-label", c.name); a.classList.toggle("long", c.name.length > 14); });
    all("[data-msg]").forEach(a => { a.dataset.msg = T(a.dataset.msg).replace(en ? "{clinic}" : "مركز لجين", () => c.name); });
    all("a[data-map]").forEach(a => { a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(site.mapQuery); });
    all('a[href="index.html"],a[href="admin.html"]').forEach(a => { a.href = a.getAttribute("href") + "?c=" + encodeURIComponent(slug); });
    if (en) { // باقي النصوص المكتوبة في الـ HTML نفسه
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode, k = n.data.trim(); if (EN.ui[k]) n.data = n.data.replace(k, () => EN.ui[k]); }
      ["aria-label", "placeholder"].forEach(a => all(`[${a}]`).forEach(e => { const t = EN.ui[e.getAttribute(a)]; if (t) e.setAttribute(a, t); }));
    }
    const call = document.querySelector(".top .hcall");
    if (hasEn && call) { // زر اللغة في أعلى الصفحة
      const a = document.createElement("a"), u = "index.html?c=" + encodeURIComponent(slug);
      Object.assign(a, { className: "lang", href: en ? u : u + "&lang=en", lang: en ? "ar" : "en", innerHTML: en ? "العربية" : "En<span>glish</span>" });
      a.setAttribute("aria-label", a.textContent);
      call.before(a);
    }
    document.documentElement.classList.add("clinic-ready");
  };
})();
