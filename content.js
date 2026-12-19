/* بيانات الموقع: كل ما يعدّله صاحب العيادة من لوحة التحكم موجود هنا.
   لوحة التحكم تحفظ نسخة معدّلة، والصفحة تقرأها بدل القيم الافتراضية. */
(function () {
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

  const KEY = "lujain-content-v1", STATS = "lujain-stats-v1";
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const saved = read(KEY);
  const site = Object.assign({}, DEFAULTS, saved || {});

  window.SITE = site;
  window.SITE_DEFAULTS = DEFAULTS;
  window.SITE_KEY = KEY;
  window.SITE_STATS_KEY = STATS;
  window.saveSite = data => { try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; } };
  window.resetSite = () => { try { localStorage.removeItem(KEY); } catch (e) {} };
  window.priceOf = id => { for (const g of site.services) for (const s of g.items) if (s.id === id) return s.price; return null; };
  window.fmt = n => Number(n).toLocaleString("ar-EG");

  // عدّاد بسيط للزيارات وطلبات الحجز، يُخزَّن حسب اليوم
  window.track = type => {
    try {
      const st = read(STATS) || {}, d = new Date(), day = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      st[day] = st[day] || {}; st[day][type] = (st[day][type] || 0) + 1;
      localStorage.setItem(STATS, JSON.stringify(st));
    } catch (e) {}
  };
  window.readStats = () => read(STATS) || {};
})();
