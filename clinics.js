/* العيادات: كل عيادة لها ديمو باسمها من نفس الموقع، على اللينك ‎?c=slug
   مثال:  index.html?c=mansoura-demo   و   admin.html?c=mansoura-demo

   لإضافة عيادة انسخ أي بلوك وغيّر بياناته:
     slug       مفتاح البلوك نفسه: حروف إنجليزي صغيرة وأرقام و - فقط، من غير مسافات
     name       اسم العيادة كما يظهر في الهيدر
     phone      رقم الحجز كما يظهر للمرضى (موبايل، أو أرضي بكود المحافظة)
     whatsapp   رقم واتساب: 010... أو 2010... الاتنين شغالين
     city       المدينة
     address    العنوان (المدينة تُضاف وحدها لو مش مكتوبة فيه)
     color      لون العيادة، بصيغة ‎#rrggbb
   اختياري:
     tagline      السطر الصغير تحت الاسم (الافتراضي «لطب وتجميل الأسنان»)
     mapQuery     نص البحث على خرائط جوجل، لو البحث بالاسم والعنوان مش بيوصل للمكان الصح
     addressNote  علامة مميزة، مثل «الدور الثاني، فوق الصيدلية»

   للعيادات الحقيقية (وجود facts هو اللي بيشغّل الوضع ده):
     facts        أرقام وحقائق من صفحة العيادة نفسها: [["القيمة", "الوصف"], ...]. الأولى تظهر فوق العنوان الكبير فقط، والباقي في «عن المركز»
     doctors      كل الأطباء: [["الاسم", "التخصص", "نبذة"], ...]. التخصص والنبذة وصورة الطبيب (رابع خانة) اختياريين. [] = أماكن فاضية واضحة
     branches     فروع أو أرقام تانية: [["الاسم", "العنوان", "الرقم"], ...]
     logo         مسار اللوجو، و fb لينك صفحة الفيسبوك (مصدر المعلومات)
     photo        صورة الفريق أو الطبيب في الهيرو. من غيرها بيظهر لوجو كبير وأسماء الأطباء
     needs        أزرار «بماذا نساعدك؟» بالترتيب، من المفاتيح الموجودة في NEEDS في index.html (اختياري)
     hero, intro  العنوان الكبير والسطر اللي تحته
     style        شكل الموقع: deep أو light أو luxe
     focus        اسم مجموعة الخدمات اللي تظهر الأول
   في الوضع ده بتختفي كل ادعاءات لُجين (الأسعار، التقسيط، المواعيد، التعقيم...). ماتكتبش حاجة مش من مصدر.

   الملف ده عام: أي حد يفتح الموقع يقدر يقرأه، فلا تكتب فيه ملاحظات خاصة. */
globalThis.CLINICS = {
  // عيادات دمياط الجديدة. المعلومات من صفحاتهم العامة على فيسبوك وخرائط جوجل، ديسمبر ٢٠٢٦
  "ouf": {
    name: "عيادة د. أحمد عوف",
    tagline: "لطب وتجميل الأسنان",
    phone: "01007942921",
    whatsapp: "01007942921",
    city: "دمياط الجديدة",
    address: "شارع الصعيدي القديم",
    mapQuery: "Dr. Ahmed Ouf Dental clinic, New Damietta",
    color: "#0288d1",
    logo: "logos/ouf.jpg",
    style: "light",
    fb: "https://www.facebook.com/oufdentalcare",
    needs: ["cosmetic", "pain", "broken", "ortho", "implant", "kids"],
    hero: "ابتسامتك مع د. أحمد عوف وفريقه",
    intro: "ثلاثة أطباء لعلاج وتجميل الأسنان، في شارع الصعيدي القديم بدمياط الجديدة.",
    doctors: [["د. أحمد عوف"], ["د. فاطمة المنسي"], ["د. محمد يحيى"]],
    facts: [["٥ من ٥", "على خرائط جوجل (٢٠ مراجعة)"], ["١٢ ألف", "متابع على فيسبوك"], ["١٠٠٪", "يرشّحون العيادة (١١ مراجعة على فيسبوك)"]]
  },
  "jolie": {
    name: "Jolie Dental Care",
    tagline: "مركز جولي لطب الأسنان",
    phone: "01017878696",
    whatsapp: "01017878696",
    city: "دمياط الجديدة",
    address: "شارع الصعيدي القديم، برج الأطباء، الدور الثالث",
    addressNote: "خلف مطعم الحي الشرقي.",
    mapQuery: "Jolie Dental Care, New Damietta",
    color: "#6b4636",
    logo: "logos/jolie.jpg",
    photo: "photos/jolie.jpg",
    style: "luxe",
    fb: "https://www.facebook.com/Jolie.Dental.Care",
    hero: "كل تخصصات الأسنان في مكان واحد",
    intro: "فريق متكامل من الأخصائيين في برج الأطباء بدمياط الجديدة. ابتسامتك هي تحفتنا الفنية.",
    doctors: [["د. محمد الدياسطي"]],
    facts: [["٤٫٦ من ٥", "على خرائط جوجل (١٠ مراجعات)"], ["١٢ ألف", "متابع على فيسبوك"]]
  },
  "lamie": {
    name: "Lamie Dental Centers",
    tagline: "مراكز د. محمد لمعي للأسنان",
    phone: "01061676191",
    whatsapp: "01061676191",
    city: "دمياط الجديدة",
    address: "المركزية، طريق الإستاد، صيام مول، الدور الثالث",
    addressNote: "بجوار حلواني شريف الزيني.",
    mapQuery: "Lamie Dental New Damietta",
    color: "#5b8f22",
    logo: "logos/lamie.jpg",
    style: "light",
    focus: "التجميل",
    fb: "https://www.facebook.com/LamieDental/",
    needs: ["cosmetic", "pain", "broken", "implant", "ortho", "kids"],
    hero: "مركز د. محمد لمعي لتجميل الأسنان",
    intro: "فرعان لخدمتك: صيام مول بطريق الإستاد في دمياط الجديدة، وبرج الإمام في دمياط.",
    doctors: [["د. محمد لمعي", "تجميل الأسنان"]],
    facts: [["٤٫٧ من ٥", "على خرائط جوجل (٢١ مراجعة)"], ["٤٧ ألف", "متابع على فيسبوك"], ["٢٩٩ ألف", "مشاهدة لفيديو المركز على فيسبوك"]],
    branches: [["دمياط", "برج الإمام، الدور الرابع", "01210703030"]]
  },
  "ortho-master": {
    name: "Ortho Master",
    tagline: "مركز تقويم الأسنان",
    phone: "01060122756",
    whatsapp: "01060122756",
    city: "دمياط الجديدة",
    address: "نهاية شارع البشبيشي",
    mapQuery: "Ortho Master Center - Dr Ali Ebeid, New Damietta",
    color: "#173f8f",
    logo: "logos/ortho-master.jpg",
    photo: "photos/ortho-master.jpg",
    style: "deep",
    focus: "التقويم والزراعة",
    fb: "https://www.facebook.com/orthomaster.center",
    needs: ["ortho", "follow", "pain", "broken", "kids", "other"],
    hero: "تقويم الأسنان في دمياط الجديدة، بكل حب",
    intro: "مركز د. علي عبيد المتخصص في تقويم الأسنان، في نهاية شارع البشبيشي.",
    doctors: [["د. علي عبيد", "تقويم الأسنان"]],
    facts: [["٥ من ٥", "على خرائط جوجل (١١٢ مراجعة)"], ["١١ ألف", "متابع على فيسبوك"], ["١٠٠٪", "يرشّحون المركز (٨ مراجعات على فيسبوك)"]],
    branches: [["الخط الأرضي", "للحجز والاستفسار", "0572070411"]]
  },
  "master": {
    name: "مركز ماستر",
    tagline: "لتقويم وزراعة الأسنان",
    phone: "01023601771",
    whatsapp: "01023601771",
    city: "دمياط الجديدة",
    address: "أول شارع الإمارات، مقابل جامعة حورس",
    mapQuery: "Master Dental Clinic & Academy, New Damietta",
    color: "#3431b5",
    logo: "logos/master.jpg",
    photo: "photos/master.jpg",
    style: "light",
    focus: "التقويم والزراعة",
    fb: "https://www.facebook.com/MasterDentalCenter1",
    needs: ["ortho", "implant", "pain", "broken", "cosmetic", "kids"],
    hero: "تقويم وزراعة الأسنان أمام جامعة حورس",
    intro: "جميع خدمات طب الأسنان في مكان واحد، مع د. فتحي فوزي غنيم ود. عماد سامي الحواوشي.",
    doctors: [["د. فتحي فوزي غنيم"], ["د. عماد سامي الحواوشي"]],
    facts: [["٥ من ٥", "على خرائط جوجل (١٣ مراجعة)"]]
  },
  "marhaba": {
    name: "Marhaba Dental Lounge",
    tagline: "مرحبا لطب الأسنان",
    phone: "01501609000",
    whatsapp: "01501609000",
    city: "دمياط الجديدة",
    address: "المركزية، امتداد الكنيسة",
    mapQuery: "Marhaba Dental Lounge, New Damietta",
    color: "#a67c2e",
    logo: "logos/marhaba.jpg",
    photo: "photos/marhaba.jpg",
    style: "luxe",
    fb: "https://www.facebook.com/marhaba.dental.lounge",
    needs: ["pain", "implant", "cosmetic", "kids", "ortho", "broken"],
    hero: "خمسة أطباء لكل أفراد العائلة",
    intro: "استشاريون في التجميل وجراحة الوجه والفكين، وأستاذ طب أسنان الأطفال، وأخصائي زراعة، في مكان واحد.",
    doctors: [
      ["د. مسعد سليم", "استشاري طب وتجميل الأسنان", "", "photos/marhaba-1.jpg"],
      ["د. إبراهيم عزب", "استشاري جراحة الوجه والفكين", "", "photos/marhaba-2.jpg"],
      ["د. أحمد والي", "أستاذ ورئيس قسم طب أسنان الأطفال", "", "photos/marhaba-3.jpg"],
      ["د. شريف حجازي", "أخصائي زراعة الأسنان", "", "photos/marhaba-4.jpg"],
      ["د. محمد نعمان", "استشاري طب وتجميل الأسنان", "", "photos/marhaba-5.jpg"]
    ],
    facts: [["٤٫٩ من ٥", "على خرائط جوجل (٥١ مراجعة)"], ["٩٫٧ ألف", "متابع على فيسبوك"]]
  },
  "elshwehy": {
    name: "مركز الشويحي للأسنان",
    tagline: "Elshwehy Dental Center",
    phone: "01060048510",
    whatsapp: "01060048510",
    city: "دمياط الجديدة",
    address: "نهاية شارع الصعيدي، أمام مسجد الأمناء",
    mapQuery: "مركز د/ايمن الشويحى للأسنان دمياط الجديدة",
    color: "#2f86ad",
    logo: "logos/elshwehy.jpg",
    style: "light",
    focus: "التجميل",
    fb: "https://www.facebook.com/ElshwehyDentalClinic",
    needs: ["cosmetic", "implant", "ortho", "pain", "broken", "kids"],
    hero: "علاج وزراعة وتجميل وتقويم الأسنان",
    intro: "مركز الشويحي للأسنان في دمياط الجديدة ودمياط: علاج وزراعة وتقويم، وقشور فينير وتبييض بالليزر.",
    doctors: [["د. أيمن الشويحي"]],
    facts: [["٩٦٪", "يرشّحون المركز (١٢ مراجعة على فيسبوك)"], ["٨٫١ ألف", "متابع على فيسبوك"]],
    branches: [["دمياط", "شارع صلاح سالم، أعلى دمياط سكان للأشعة", "01067774487"]]
  },
  "helmy": {
    name: "مركز أ.د. حلمي حسن",
    tagline: "لزراعة وتقويم الأسنان",
    phone: "01095796581",
    whatsapp: "01095796581",
    city: "دمياط الجديدة",
    address: "المنطقة المركزية، عمارة 48، مقابل البقري للسيارات",
    addressNote: "بعد B.TECH بعمارتين، أعلى محمصة أبو يسن.",
    mapQuery: "عيادة الدكتور حلمي حسن لزراعة الأسنان، دمياط الجديدة",
    color: "#0b3fae",
    logo: "logos/helmy.jpg",
    photo: "photos/helmy.jpg",
    style: "deep",
    focus: "التقويم والزراعة",
    fb: "https://www.facebook.com/Drhelmy.Dental",
    needs: ["implant", "ortho", "pain", "broken", "cosmetic", "kids"],
    hero: "خبرة ١٦ عامًا في زراعة الأسنان",
    intro: "مع الأستاذ الدكتور حلمي حسن، في المنطقة المركزية بدمياط الجديدة.",
    doctors: [["أ.د. حلمي حسن", "دكتوراه واستشاري زراعة الأسنان", "", "photos/helmy-1.jpg"]],
    facts: [["٤٫٨ من ٥", "على خرائط جوجل (١٨ مراجعة)"], ["٤٫٢ ألف", "متابع على فيسبوك"]]
  },
  "vip": {
    name: "VIP Dental Clinic",
    tagline: "عيادة د. محمد وردة",
    phone: "01203883283",
    whatsapp: "01203883283",
    city: "دمياط الجديدة",
    address: "منتصف شارع أبو الخير، أعلى كافيه Equal",
    mapQuery: "VIP Dental Clinic, ابو الخير، دمياط الجديدة",
    color: "#1f5f86",
    logo: "logos/vip.jpg",
    photo: "photos/vip.jpg",
    style: "luxe",
    focus: "التجميل",
    fb: "https://www.facebook.com/DOC.MOHAMMEDWARDA",
    needs: ["cosmetic", "pain", "broken", "implant", "ortho", "kids"],
    hero: "ابتسامتك تبدأ مع د. محمد وردة",
    intro: "احجز كشف تجميل أسنان في أقرب فرع لك.",
    doctors: [["د. محمد وردة", "تجميل الأسنان", "", "photos/vip-1.jpg"]],
    facts: [["فرعان", "في دمياط الجديدة وميت أبو غالب"], ["١٫٦ ألف", "متابع على فيسبوك"]],
    branches: [["ميت أبو غالب", "أمام مستشفى ميت أبو غالب المركزي", "01203883283"]]
  },
  "shata": {
    name: "مركز د. عبد الرحمن شطا",
    tagline: "لطب وجراحة الفم والأسنان",
    phone: "01555677118",
    whatsapp: "01555677118",
    city: "دمياط الجديدة",
    address: "أول شارع الصعيدي الجديد، بجوار صيدلية الصعيدي",
    mapQuery: "دكتور عبد الرحمن شطا، دمياط الجديدة",
    color: "#128f88",
    logo: "logos/shata.jpg",
    style: "light",
    fb: "https://www.facebook.com/dr.shata.dentalcenter",
    hero: "الابتسامة تبدأ مع د. عبد الرحمن شطا",
    intro: "أيدٍ تثق بها ورعاية حديثة لطب وجراحة الفم والأسنان.",
    doctors: [["د. عبد الرحمن إسماعيل شطا", "طب وجراحة الفم والأسنان"]],
    facts: [["٤٫٨ من ٥", "على خرائط جوجل (١٨ مراجعة)"], ["١٫٢ ألف", "متابع على فيسبوك"]],
    branches: [["كفر سعد", "التفتيش، شارع ناصر، أمام فرع فودافون", "01555677118"], ["الخط الأرضي", "دمياط الجديدة", "0572426265"]]
  },

  // أمثلة ببيانات وهمية. استبدلها بالعيادات الحقيقية
  "mansoura-demo": {
    name: "عيادة مثال المنصورة",
    phone: "050 000 0000",
    whatsapp: "01000000001",
    city: "المنصورة",
    address: "شارع الجمهورية",
    color: "#0f766e"
  },
  "portsaid-demo": {
    name: "عيادة مثال بورسعيد",
    phone: "066 000 0000",
    whatsapp: "201000000002",
    city: "بورسعيد",
    address: "شارع 23 يوليو",
    color: "#b4235a"
  },
  "damietta-demo": {
    name: "عيادة مثال دمياط",
    phone: "057 000 0000",
    whatsapp: "01000000003",
    city: "دمياط",
    address: "شارع الجلاء، دمياط",
    color: "#6d3fc0"
  }
};

/* البحث عن عيادة بالـ slug. يستخدمها content.js في المتصفح و middleware.js على Vercel */
globalThis.findClinic = param => {
  const slug = String(param || "").trim().toLowerCase();
  if (!slug || !Object.prototype.hasOwnProperty.call(CLINICS, slug)) return null;
  const c = Object.assign({ slug }, CLINICS[slug]);
  c.tagline = c.tagline ?? (/[أا]سنان/.test(c.name) ? "" : "لطب وتجميل الأسنان");
  c.full = (c.name + " " + c.tagline).trim();
  return c;
};
