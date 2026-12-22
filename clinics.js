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

   الملف ده عام: أي حد يفتح الموقع يقدر يقرأه، فلا تكتب فيه ملاحظات خاصة. */
globalThis.CLINICS = {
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
