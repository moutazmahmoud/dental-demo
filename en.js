/* النسخة الإنجليزي: ‎?c=slug&lang=en
   هنا النصوص بس. الصور والأرقام والألوان والمواعيد بتتاخد من clinics.js، فمفيش حاجة بتتكتب مرتين.

   ui       كل نص ثابت في الصفحة: "العربي": "الإنجليزي". الصفحة بتستخدمه من خلال T("العربي") في content.js.
            {0} و {1} أماكن القيم المتغيرة. أي نص عربي جديد في index.html بيظهر للعيادة الحقيقية لازم له سطر هنا
   clinics  نصوص كل عيادة بنفس ترتيب clinics.js: shots وصف الصور بالترتيب، و services من غير المفتاح، و branches من غير الرقم.
            العيادة اللي مش موجودة هنا مايظهرش عندها زرار اللغة
   النبرة: زي العربي، العيادة بتكلم المريض ببساطة، ومن غير وعود. */
globalThis.EN = {
  ui: {
    // أعلى الصفحة
    "تصوّر مقترح، وليس الموقع الرسمي": "Proposed design, not the official site",
    "شاهد لوحة التحكم": "Dashboard",
    "عايز الموقع ده لعيادتك؟": "Want this site for your clinic?", "عايز الموقع؟": "Want this site?",
    "السلام عليكم، شفت نموذج موقع {0} وعايز أعرف التفاصيل.": "Hello, I saw the website you designed for {0} and I'd like to know more.",
    "أقسام الصفحة": "Page sections",
    "من نحن": "About us", "العلاجات": "Treatments", "التقييمات": "Reviews", "الموقع": "Location",
    "اتصل بالمركز": "Call the clinic", "اتصل الآن": "Call now", "احجز عبر واتساب": "Book on WhatsApp",
    "السلام عليكم، أرغب في حجز موعد كشف في مركز لجين.": "Hello, I'd like to book a check-up at {clinic}.",
    "السلام عليكم، لدي استفسار.": "Hello, I have a question.",
    // الهيرو
    "احجز موعد كشف": "Book a check-up", "اتصل بنا": "Call us",
    "{0} من ٥": "{0} out of 5", "{0} على جوجل": "{0} on Google", "مراجعة": "reviews", "مراجعات": "reviews",
    "مفتوح حتى {0}": "Open until {0}", "نفتح اليوم {0}": "Opens today at {0}", "نفتح غدًا {0}": "Opens tomorrow at {0}", "نفتح {0} {1}": "Opens {0} at {1}",
    "فريق {0}": "The {0} team",
    // الشخصية في أول الصفحة، ورسم اختيار السن
    "أهلًا بك،": "Welcome!", "كيف نساعدك؟": "How can we help?", "اختر ما يناسبك": "Pick one to start",
    "رسم الأسنان، اختر السن الذي يؤلمك": "Tooth chart, choose the tooth that hurts",
    "أي سن يؤلمك؟": "Which tooth hurts?", "اضغط على السن من الرسم، كأنك تنظر في المرآة": "Tap it on the chart, as if you were looking in a mirror",
    "الأسنان العلوية": "Upper teeth", "الأسنان السفلية": "Lower teeth", "يمينك": "Right", "يسارك": "Left", "لا أعرف أي سن": "Not sure which tooth", "التالي": "Next",
    // ماذا يحتاج المريض (goals في index.html): الأزرار، ثم الاختيارات، ثم الشرح والرسالة
    "ماذا تحتاج؟": "What do you need?", "ألم في سن": "Tooth pain", "ابتسامة أجمل": "Nicer smile", "لطفلي": "My child",
    "ما الذي تحب تغييره؟": "What would you like to change?", "كم سنًا تريد تعويضه؟": "How many teeth do you want to replace?", "ما الذي يحتاجه طفلك؟": "What does your child need?",
    "لون الأسنان": "Tooth color", "شكل الأسنان الأمامية": "Shape of my front teeth", "سن واحد": "One tooth", "أكثر من سن": "More than one tooth", "أول كشف": "First check-up", "ألم أو تسوس": "Pain or decay",
    "أرسل طلبك عبر واتساب": "Send your request on WhatsApp",
    "يتغيّر اللون بسبب التصبغات أو مع الوقت أو بعد علاج قديم. يعرف الطبيب السبب في الكشف، ويختار معك الطريقة المناسبة.": "Teeth change color from stains, with time, or after old dental work. The dentist finds the cause at your check-up and chooses the right option with you.",
    "السلام عليكم، أرغب في تفتيح لون أسناني، وأريد حجز موعد كشف في {0}.": "Hello, I'd like to make my teeth lighter. Can I book a check-up at {0}?",
    "احكِ لنا ما الذي لا يعجبك: الطول أو المسافات أو كسر قديم. يفحص الطبيب أسنانك ويوضح لك ما يناسبك قبل أن تبدأ.": "Tell us what bothers you: length, gaps or an old chip. The dentist examines your teeth and explains what suits you before you start.",
    "السلام عليكم، أرغب في تحسين شكل أسناني الأمامية، وأريد حجز موعد كشف في {0}.": "Hello, I'd like to improve the shape of my front teeth. Can I book a check-up at {0}?",
    "نبدأ بكشف يوضح إن كنت تحتاج إلى تقويم، وأي نوع يناسب أسنانك وعمرك.": "We start with a check-up to see whether you need braces or aligners, and which type suits your teeth and age.",
    "السلام عليكم، أسناني غير منتظمة وأرغب في ترتيبها، وأريد حجز موعد كشف في {0}.": "Hello, my teeth are crooked and I'd like to straighten them. Can I book a check-up at {0}?",
    "يمكن تعويض السن المفقود بالزراعة أو بالتركيبات، ويخبرك الطبيب بالأنسب لك بعد الكشف.": "A missing tooth can be replaced with an implant or a bridge. The dentist tells you which suits you after the check-up.",
    "السلام عليكم، لدي سن مفقود وأرغب في تعويضه، وأريد حجز موعد كشف في {0}.": "Hello, I have a missing tooth and I'd like to replace it. Can I book a check-up at {0}?",
    "يمكن تعويضها بالزراعة أو بالتركيبات. يختلف عدد الزرعات من حالة إلى أخرى، ويحدده الطبيب بعد الكشف.": "They can be replaced with implants or bridges. The number of implants differs from one case to another, and the dentist decides it after the check-up.",
    "السلام عليكم، لدي أكثر من سن مفقود وأرغب في تعويضها، وأريد حجز موعد كشف في {0}.": "Hello, I have more than one missing tooth and I'd like to replace them. Can I book a check-up at {0}?",
    "نتعرف على طفلك ونفحص أسنانه بهدوء. الكشف المبكر يساعد على اكتشاف التسوس قبل أن يؤلمه.": "We get to know your child and check their teeth gently. An early check-up helps find decay before it hurts.",
    "السلام عليكم، أرغب في حجز أول كشف لأسنان طفلي في {0}.": "Hello, I'd like to book my child's first dental check-up at {0}.",
    "التسوس في السن اللبني قد يضر السن الدائم تحته، فلا تنتظر حتى يسقط وحده.": "Decay in a baby tooth can harm the permanent tooth under it, so don't wait for it to fall out.",
    "السلام عليكم، طفلي لديه ألم أو تسوس في أسنانه، وأريد حجز موعد كشف له في {0}.": "Hello, my child has tooth pain or decay. Can I book a check-up at {0}?",
    "تساعد المتابعة المبكرة على معرفة الوقت المناسب للتقويم. يفحص الطبيب أسنان طفلك ويخبرك إن كان يحتاج إليه الآن.": "Early visits help find the right time for braces. The dentist checks your child's teeth and tells you if they are needed now.",
    "السلام عليكم، أسنان طفلي غير منتظمة، وأريد حجز موعد كشف له في {0}.": "Hello, my child's teeth are crooked. Can I book a check-up at {0}?",
    "قاطع أمامي": "front tooth", "قاطع جانبي": "side incisor", "ناب": "canine", "ضاحك": "premolar", "ضرس": "molar", "ضرس العقل": "wisdom tooth",
    "{0} في الفك العلوي، الجهة اليمنى": "Upper right {0}", "{0} في الفك العلوي، الجهة اليسرى": "Upper left {0}",
    "{0} في الفك السفلي، الجهة اليمنى": "Lower right {0}", "{0} في الفك السفلي، الجهة اليسرى": "Lower left {0}",
    "{0}، رقم {1}": "{0}, number {1}", "{0}، السن رقم {1}": "{0}, tooth {1}",
    "إلغاء الاختيار": "Clear selection", "ما الذي تشعر به في هذا السن؟": "What do you feel in this tooth?", "تغيير": "Change",
    "ألم": "Pain", "حساسية من الساخن والبارد": "Sensitive to hot and cold", "كسر": "Broken or chipped", "تغيّر في اللون": "Change in color",
    "سقوط الحشو": "Lost filling", "نزيف من اللثة": "Bleeding gums", "ألم أثناء ظهوره": "Pain as it comes in", "سن مفقود": "Missing tooth",
    "للألم أكثر من سبب، ويعرفه الطبيب بعد الكشف. احجز موعدك ولا تنتظر حتى يزيد.": "Pain has more than one cause, and the dentist finds it at the check-up. Book your visit and don't wait for it to get worse.",
    "للحساسية أكثر من سبب، ويعرفه الطبيب بعد الكشف ويختار معك ما يناسبك.": "Sensitivity has more than one cause. The dentist finds it at the check-up and chooses with you what suits you.",
    "يفحص الطبيب حجم الكسر ومكانه، ثم يوضح لك طرق ترميمه.": "The dentist checks the size and place of the break, then explains the ways to repair it.",
    "لتغيّر اللون أكثر من سبب، ولكل سبب علاج مختلف يوضحه لك الطبيب بعد الكشف.": "A change in color has more than one cause. Each has a different treatment, and the dentist explains yours after the check-up.",
    "يفحص الطبيب السن أولًا، ثم يختار الحشو المناسب. يُفضّل ألا تتأخر.": "The dentist checks the tooth first, then chooses the right filling. It is better not to wait.",
    "لنزيف اللثة أكثر من سبب، ويعرفه الطبيب بعد الكشف ويوضح لك ما تحتاج إليه.": "Bleeding gums have more than one cause. The dentist finds it at the check-up and explains what you need.",
    "يفحص الطبيب ضرس العقل، ويخبرك إن كان يحتاج إلى متابعة أو علاج.": "The dentist checks the wisdom tooth and tells you if it needs follow-up or treatment.",
    "يحدد الطبيب السن في الكشف": "The dentist will find the tooth", "اختر ما تشعر به": "Pick what you feel",
    "السلام عليكم، أعاني من ألم في أسناني ولا أعرف أي سن بالضبط. أرغب في حجز موعد كشف في {0}.": "Hello, I have tooth pain but I'm not sure which tooth. I'd like to book a check-up at {0}.",
    "السلام عليكم، أعاني من حساسية من الساخن والبارد ولا أعرف أي سن بالضبط. أرغب في حجز موعد كشف في {0}.": "Hello, my teeth are sensitive to hot and cold but I'm not sure which tooth. I'd like to book a check-up at {0}.",
    "السلام عليكم، لدي كسر في أحد أسناني ولا أعرف أي سن بالضبط. أرغب في حجز موعد كشف في {0}.": "Hello, one of my teeth is broken or chipped but I'm not sure which one. I'd like to book a check-up at {0}.",
    "السلام عليكم، سقط حشو من أحد أسناني ولا أعرف أي سن بالضبط. أرغب في حجز موعد كشف في {0}.": "Hello, I lost a filling but I'm not sure which tooth it came from. I'd like to book a check-up at {0}.",
    "السلام عليكم، أعاني من نزيف في اللثة ولا أعرف مكانه بالضبط. أرغب في حجز موعد كشف في {0}.": "Hello, my gums bleed but I'm not sure where exactly. I'd like to book a check-up at {0}.",
    "يمكن تعويض السن المفقود بالزراعة أو بالتركيبات، ويخبرك الطبيب بالأنسب لك بعد الكشف.": "A missing tooth can be replaced with an implant or a bridge. The dentist tells you which suits you after the check-up.",
    "اسمك": "Your name", "اليوم المناسب": "Preferred day", "أقرب موعد متاح": "First available",
    "أرسل حالتك عبر واتساب": "Send your case on WhatsApp",
    // رسالة السن المختار: جملة كاملة لكل مشكلة، و{0} السن و{1} رقمه و{2} العيادة
    "msg:ألم": "Hello, I have pain in my {0} (tooth {1}). I'd like to book a check-up at {2}.",
    "msg:حساسية من الساخن والبارد": "Hello, my {0} (tooth {1}) is sensitive to hot and cold. I'd like to book a check-up at {2}.",
    "msg:كسر": "Hello, my {0} (tooth {1}) is broken or chipped. I'd like to book a check-up at {2}.",
    "msg:تغيّر في اللون": "Hello, the color of my {0} (tooth {1}) has changed. I'd like to book a check-up at {2}.",
    "msg:سقوط الحشو": "Hello, I lost the filling in my {0} (tooth {1}). I'd like to book a check-up at {2}.",
    "msg:نزيف من اللثة": "Hello, my gum bleeds around my {0} (tooth {1}). I'd like to book a check-up at {2}.",
    "msg:ألم أثناء ظهوره": "Hello, my {0} (tooth {1}) hurts as it comes in. I'd like to book a check-up at {2}.",
    "msg:سن مفقود": "Hello, my {0} (tooth {1}) is missing. I'd like to book a check-up at {2}.",
    "السلام عليكم،": "Hello,", "السلام عليكم، أنا {0}.": "Hello, this is {0}.", "\nاليوم المناسب: {0}": "\nPreferred day: {0}",
    // الصور
    "جولة داخل المركز": "Inside the clinic", "كبّر الصورة": "Enlarge photo", "صورة من {0}": "Photo from {0}", "معاينة الصور": "Photo viewer",
    "الصورة السابقة": "Previous photo", "الصورة التالية": "Next photo", "إغلاق": "Close", "{0} من {1}": "{0} of {1}",
    // من نحن والعلاجات
    "أهلًا بك في {0}": "Welcome to {0}", "تابعنا على فيسبوك": "Follow us on Facebook", "أطباؤنا": "Our dentists",
    "الخدمات": "Services", "اختر العلاج وشاهد خطواته على الفك.": "Choose a treatment and watch its steps on the jaw.",
    "رسم مبسّط للتوضيح، ويحدد الطبيب خطوات علاجك بعد الكشف.": "A simplified illustration. Your dentist sets your treatment steps after the check-up.",
    "بعد الكشف": "After the check-up", "{0} جنيه": "EGP {0}", "احجز كشفًا": "Book a check-up", "اسألنا على واتساب": "Ask us on WhatsApp",
    "السلام عليكم، أرغب في الاستفسار عن {0} في {1}.": "Hello, I have a question about {0} at {1}.",
    "إعادة العرض": "Replay", "قبل": "Before", "بعد": "After", "خطوات العلاج، من قبل إلى بعد": "Treatment steps, from before to after",
    // خطوات المشاهد (jaw3d-care.js)
    "تثبيت الزرعة مكان الجذر": "The implant takes the place of the root", "تركيب السن الجديد فوقها": "The new tooth is fitted on top", "سن ثابت بجوار أسنانك": "A fixed tooth beside your own",
    "سن مكسور": "Broken tooth", "تجهيز ما بقي من السن": "We prepare what is left of the tooth", "وضع التركيبة فوقه": "The crown goes on top", "التركيبة تغطي السن وتحميه": "The crown covers the tooth and protects it",
    "تسوس في السن": "Decay in the tooth", "إزالة التسوس": "We remove the decay", "وضع الحشو": "We place the filling", "حشو بلون السن": "A tooth-colored filling",
    "التهاب وصل إلى عصب السن": "Inflammation has reached the nerve", "تنظيف القناة من الداخل": "We clean the canal inside", "حشو القناة وغلقها": "We fill the canal and seal it", "السن باقٍ في مكانه": "The tooth stays in place",
    "أسنان غير منتظمة": "Uneven teeth", "تركيب التقويم": "The braces go on", "تتحرك الأسنان بالتدريج": "The teeth move gradually", "يُزال التقويم في النهاية": "The braces come off at the end",
    "قالب شفاف على مقاس أسنانك": "A clear aligner made to fit your teeth", "تخلعه وقت الأكل بسهولة": "Easy to take out when you eat",
    "لون أو شكل لا يعجبك": "A color or shape you don't like", "قشرة رقيقة على الوجه الأمامي للسن": "A thin veneer on the front of the tooth", "شكل ولون جديدان لابتسامتك": "A new shape and color for your smile",
    "أسنان تغيّر لونها": "Teeth that have changed color", "تفتيح اللون": "The color gets lighter", "بعد التبييض": "After whitening",
    "جير متراكم عند اللثة": "Tartar built up at the gums", "إزالة الجير": "We remove the tartar", "أسنان أنظف ولثة أهدأ": "Cleaner teeth and calmer gums",
    "البارد يصل إلى عصب السن": "Cold reaches the nerve", "علاج الجزء الحساس من السن": "We treat the sensitive part of the tooth", "حماية من الساخن والبارد": "Protection from hot and cold",
    "تسوس في سن لبني، وتحته السن الدائم": "Decay in a baby tooth above an adult tooth", "إهماله قد يضر السن الدائم": "Left alone, it can harm the adult tooth",
    "تنظيف التسوس ووضع الحشو": "We clean the decay and place a filling", "السن اللبني يحفظ المكان مع نمو طفلك": "The baby tooth holds the space as your child grows",
    "يسقط في وقته ليظهر السن الدائم": "It falls out in its own time for the adult tooth", "السن الدائم في مكانه": "The adult tooth is in its place",
    // الحالات والمراجعات
    "الحالة {0}": "Case {0}", "حالات قبل وبعد": "Before and after", "اسحب الخط في منتصف الصورة لتقارن بين شكل الأسنان قبل العلاج وبعده.": "Drag the line in the middle of the photo to compare the teeth before and after treatment.",
    "قبل وبعد": "Before & after", "قبل العلاج وبعده": "Before and after", "اسحب الخط على الصورة وشاهد الفرق.": "Drag the line across the photo to see the difference.",
    "فينير": "Veneers", "شكل ولون جديدان للأسنان الأمامية": "A new shape and color for your front teeth", "تبييض الأسنان": "Whitening", "لون أفتح لأسنانك الطبيعية": "A lighter shade for your natural teeth",
    "أسنان مرتبة بعد التزاحم": "Crowded teeth brought into line", "سن ثابت مكان السن المفقود": "A fixed tooth where one was missing",
    "تركيبات الأسنان": "Crowns", "سن مكسور يستعيد شكله": "A broken tooth gets its shape back", "تنظيف الأسنان": "Cleaning", "إزالة الجير والتصبغات": "Tartar and stains removed",
    "صورة توضيحية": "Illustrative photo", "صور «قبل وبعد» توضيحية.": "The before and after photos are illustrative.",
    "صور توضيحية وليست حالات من المركز. تختلف النتيجة من شخص لآخر، ويحددها الطبيب بعد الكشف.": "These are illustrations, not our patients. Results vary from person to person, and the dentist will tell you what to expect after your check-up.",
    "احجز كشفًا لحالتك": "Book a check-up",
    "اختر الحالة": "Choose a case", "اسحب للمقارنة بين قبل وبعد": "Drag to compare before and after",
    "صور حقيقية من حالات المركز، بموافقة أصحابها.": "Real cases from our clinic, shown with the patients' consent.",
    "آراء المرضى": "Patient reviews", "تقييم جوجل": "Google rating", "من {0} تقييم": "from {0} reviews", "اقرأ كل التقييمات": "Read all reviews",
    "تقييمنا من ٥ على جوجل، من {0}": "Our Google rating out of 5, from {0}",
    "اقرأ كل المراجعات على {0}": "Read all reviews on {0}", "فيسبوك": "Facebook", "جوجل": "Google",
    "ما يقدّره مرضانا فينا": "What our patients value",
    // الحجز
    "احجز موعدك": "Book your visit",
    "اكتب اسمك وما تحتاجه واليوم الذي يناسبك، وأرسلها لنا على واتساب. أو اتصل بنا مباشرة.": "Write your name, what you need and the day that suits you, and send it to us on WhatsApp. Or call us directly.",
    "لديك ألم الآن؟": "In pain now?", "اتصل بنا على {0} واسأل عن أقرب موعد متاح.": "Call us on {0} and ask for the first available time.",
    "كم تكلفة العلاج؟": "How much is treatment?", "تختلف حسب الحالة، ويحددها الطبيب بعد الكشف.": "It depends on your case. The dentist tells you after the check-up.",
    "مواعيد العمل": "Opening hours", "مواعيد فرع {0}": "{0} branch hours", "{0} إلى {1}": "{0} to {1}", "{0} و{1}": "{0} and {1}", "من {0} حتى {1}": "{0} to {1}", "مغلق": "Closed", "كل يوم": "Every day",
    "الأحد": "Sunday", "الاثنين": "Monday", "الثلاثاء": "Tuesday", "الأربعاء": "Wednesday", "الخميس": "Thursday", "الجمعة": "Friday", "السبت": "Saturday",
    "طلب موعد": "Request a visit", "الاسم": "Name", "مثال: أحمد محمد": "Your name", "الخدمة": "Service",
    "أرسل الطلب عبر واتساب": "Send on WhatsApp", "يتأكد موعدك بعد ردنا عليك على واتساب.": "Your visit is confirmed once we reply on WhatsApp.",
    "كشف": "Check-up", "ألم في الأسنان": "Toothache", "غير متأكد، أحتاج استشارة": "Not sure, I need advice",
    "تقويم الأسنان": "Braces", "متابعة تقويم": "Braces follow-up", "زراعة الأسنان": "Dental implants", "تجميل الأسنان": "Cosmetic dentistry", "أسنان طفلي": "My child's teeth",
    "اكتب اسمك حتى نتمكن من تأكيد الموعد.": "Please write your name so we can confirm your visit.",
    "السلام عليكم، أرغب في حجز موعد.\nالاسم: {0}\nالخدمة: {1}\nاليوم المناسب: {2}": "Hello, I'd like to book a visit.\nName: {0}\nService: {1}\nPreferred day: {2}",
    "ظهر الطلب في لوحة التحكم": "Your request is in the dashboard", "لصاحب العيادة، في نسخة العرض فقط": "For the clinic owner, in this demo only", "شاهده": "See it",
    "افتح الموقع على خرائط جوجل": "Open in Google Maps", "الاتجاهات على خرائط جوجل": "Directions on Google Maps", "موقع المركز على خرائط جوجل": "The clinic on Google Maps",
    // آخر الصفحة
    "التواصل": "Contact", "المركز": "The clinic", "العلاج والحشو": "Treatment and fillings", "التقويم والزراعة": "Braces and implants", "أسنان الأطفال": "Children's teeth",
    "واتساب المركز": "WhatsApp us", "الموقع على الخريطة": "Find us on the map", "اتصال": "Call", "واتساب": "WhatsApp",
    "تصوّر مقترح للعرض وليس الموقع الرسمي. المعلومات والصور من صفحة المركز على فيسبوك وخرائط جوجل.": "A proposed design for viewing, not the official website. Information and photos are from the clinic's Facebook page and Google Maps.",
    "تصوّر مقترح للعرض وليس الموقع الرسمي. المعلومات والصور من صفحة العيادة على خرائط جوجل.": "A proposed design for viewing, not the official website. Information and photos are from the clinic's Google Maps page."
  },

  clinics: {
    "tarek": {
      name: "Dental Care Clinic", tagline: "Dr. Tarek Moustafa",
      city: "Heliopolis", address: "151 El Hegaz Street, 2nd floor, Apt. 5",
      hero: "Advanced dentistry for you and your family",
      intro: "We explain your case and every step of treatment before we start, in a clean, sterile clinic on El Hegaz Street.",
      servicesTitle: "From root canals to a smile you like",
      doctors: [["Dr. Tarek Moustafa", "Assistant professor: root canal treatment, cosmetic dentistry and implants"]],
      about: {
        lead: "First you understand your case, then we start together",
        text: "After the check-up we sit down with you, show you what your teeth need and why, and answer all your questions.",
        points: [
          ["Tips for your children's teeth", "On our page we share what helps protect your child's teeth, from the vitamins they need to daily care."],
          ["Modern technology", "We rely on it when we treat every member of the family."]
        ]
      },
      services: [
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your tooth instead of losing it."],
        ["Dental implants", "For a missing tooth you want to replace with a fixed one."],
        ["Cosmetic dentistry", "For a shape or color in your front teeth that you would like to change."],
        ["Children's dentistry", "An early check-up that protects baby teeth from decay."]
      ],
      said: [
        ["Clean and sterile", "You notice it on your first visit, and we keep it that way every time."],
        ["Patient and clear", "We explain every step and give you the time you need."],
        ["Courteous service", "A polite welcome and a comfortable place to wait."]
      ],
      shots: ["Waiting area", "", "The clinic door"]
    },
    "opal": {
      name: "Opal Dental Clinics", tagline: "Dental clinic in Heliopolis",
      city: "Heliopolis", address: "151 El Sayed El Merghany Street, Almaza",
      hero: "A smile that looks like you, designed with you",
      intro: "Smile design, veneers, implants and root canal treatment, with X-rays in the clinic, in Almaza, Heliopolis.",
      servicesTitle: "From root canals to smile design",
      face: "Meet our team", hoursOf: "Heliopolis",
      doctors: [["Dr. Mohamed Dorra", "Smile design"], ["Dr. Ahmed Fekry", "Smile design"], ["Dr. Mohamed Ibrahim", "Root canal treatment"]],
      about: {
        lead: "Three dentists plan your smile with you",
        text: "We start with a check-up and X-rays in the same place. First we make sure your teeth are healthy, then we agree with you on how your smile should look.",
        points: [
          ["Our new branch in Sheikh Zayed", "Ask about it when you book, and choose the branch closer to you."],
          ["X-rays in the clinic", "They save you another trip before treatment starts."]
        ]
      },
      services: [
        ["Smile design and veneers", "If you want to change the shape or color of your front teeth. Together we choose what suits your face."],
        ["Dental implants", "For a missing tooth you want to replace with a fixed one."],
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your tooth."]
      ],
      said: [
        ["Skilled and gentle", "Careful work, and we look after your comfort during treatment."],
        ["A pleasant place to visit", "A clean clinic with a design that is easy on the eye."]
      ],
      shots: ["Reception", "", ""]
    },
    "elhoshy": {
      name: "El Hoshy Dental Clinic", tagline: "Dental clinic in Heliopolis",
      city: "Heliopolis", address: "47 Cleopatra Street, Salah El Din Square, 1st floor",
      hero: "Healthy teeth, and a better smile every day",
      intro: "Cosmetic dentistry, whitening, braces and gum care, in Salah El Din Square, Heliopolis.",
      servicesTitle: "Cosmetic dentistry and gum care",
      doctors: [["Dr. Ahmed El Hoshy", "Cosmetic dentistry"]],
      about: {
        lead: "What we speak about at conferences, we do in our clinic",
        text: "We share our experience in cosmetic fillings and veneers with other dentists, at conferences including IDCO and Africa Health ExCon.",
        points: [
          ["Know how to look after your teeth", "We show you what to do at home to look after your treatment."],
          ["Our certificates are in front of you", "You can see them on the wall from the treatment chair."]
        ]
      },
      services: [
        ["Veneers", "For a shape or color in your front teeth that you want to change."],
        ["Clear aligners or fixed braces", "For crowded or spaced teeth. At the check-up we tell you which one suits you."],
        ["Teeth whitening", "If coffee, tea or time has changed the color of your teeth."],
        ["Gum treatment", "For bleeding when you brush, swollen gums or tartar build-up."]
      ],
      said: [
        ["Clean and sterile", "Infection control is part of every visit."],
        ["We respect your time", "We do our best to see you on time."],
        ["Your comfort during treatment", "We work gently and check on you at every step."]
      ],
      shots: ["At Africa Health ExCon", "At the IDCO conference", "A lecture at Galala University"]
    },
    "karim": {
      name: "Dr. Karim Fawzy Dental Clinic", tagline: "Dental clinic in Degla, Maadi",
      city: "Maadi", address: "2/4 Street 221, Degla, 1st floor",
      hero: "Your natural teeth come first",
      intro: "Specialized care for gums and teeth, with a professor in Egypt and Germany, in Degla, Maadi.",
      servicesTitle: "Treatment that starts with your gums",
      doctors: [["Prof. Karim Fawzy", "Professor of oral medicine and periodontology"]],
      about: {
        lead: "Before we think about extraction, we look for a way to save your tooth",
        text: "Many dental problems start in the gums. We check them first, and treat the cause of the problem, not only how it looks.",
        points: [
          ["Professorship from Kiel University, Germany", "In conservative dentistry, alongside teaching in Egypt."],
          ["Coming from abroad?", "We see patients from different countries. Tell us your travel dates when you book."]
        ]
      },
      services: [
        ["Gum treatment and scaling", "For bleeding when you brush, receding gums or tartar build-up."],
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your natural tooth."],
        ["Dental implants", "For a missing tooth, once we are sure the gum around it is healthy."]
      ],
      said: [
        ["On-time appointments", "We do our best to keep your wait short."],
        ["Clean in every detail", "A clean, sterile clinic at every visit."],
        ["A comfortable cleaning", "We work gently and look after your comfort until the end."]
      ],
      shots: ["Reception", "Treatment room", "At CIDC 2026"],
      door: "The clinic sign at the entrance"
    },
    "mahmoud": {
      name: "Prof. Mohamed Mahmoud Clinic", tagline: "Implants and cosmetic dentistry", full: "Prof. Mohamed Mahmoud Dental Clinic, New Cairo",
      city: "New Cairo", address: "Cairo Medical Center (CMC), behind the Air Force Hospital, 1st floor, Clinic 106",
      hero: "A new smile starts with honest advice",
      intro: "Implants, veneers, whitening and cleaning, in two branches: New Cairo and Abbasia.",
      servicesTitle: "Implants and cosmetic care that suit your case",
      hoursOf: "New Cairo",
      doctors: [["Prof. Mohamed Mahmoud Ahmed", "Dental implants and cosmetic dentistry"]],
      about: {
        lead: "We tell you what your teeth really need",
        text: "We check your teeth and show you what needs treatment now and what can wait. The decision is yours.",
        points: [
          ["Two branches in Cairo", "New Cairo and Abbasia. Choose the one closer to you."],
          ["Our certificates are in front of you", "You will see them on the clinic wall when you visit."]
        ]
      },
      services: [
        ["Dental implants", "For one or more missing teeth you want to replace with fixed ones."],
        ["Veneers", "For a shape or color in your front teeth that you want to change."],
        ["Teeth whitening", "If you want lighter teeth, for an occasion or just for yourself."],
        ["Scaling and polishing", "If you notice yellowing or bleeding gums."]
      ],
      said: [
        ["Honest advice", "We recommend only what your case needs."],
        ["A light hand", "We work calmly and look after your comfort during treatment."],
        ["Patient and attentive", "We give you time and answer your questions."]
      ],
      shots: ["Waiting area", "The doctor's certificates"],
      door: "CMC building, Clinic 106",
      branches: [["Abbasia", "421 Ramses Street, opposite El Nour Mosque, National Bank of Egypt building, 3rd floor"]]
    },
    "reham": {
      name: "Dr. Reham Allam Dental Clinic", tagline: "Orthodontics and cosmetic dentistry",
      city: "New Cairo", address: "Elegantry Mall, Clinic 220, Mostafa Baghdady Square, South 90th Street",
      hero: "Straight teeth, and a smile you love",
      intro: "Braces, whitening and cosmetic dentistry for you and your family, in Elegantry Mall, New Cairo.",
      servicesTitle: "Braces first, then the finishing touch",
      doctors: [["Dr. Reham Allam", "Consultant orthodontist"]],
      about: {
        lead: "Whole families look after their teeth with us",
        text: "We see parents and children, and plan for each one according to their teeth and age.",
        points: [
          ["With you at every braces visit", "We adjust your braces and show you how to look after them until your next visit."],
          ["A clinic inside the mall", "Come up and follow the sign for Clinic 220."]
        ]
      },
      services: [
        ["Braces", "For crowded or spaced teeth, for you or your children. The check-up shows when to start."],
        ["Cosmetic dentistry", "For a shape or color in your front teeth that you want to change."],
        ["Teeth whitening", "If you want lighter teeth, before an occasion or after your braces come off."]
      ],
      said: [
        ["Clean and sterile", "A clean place, and sterilized instruments for every patient."],
        ["Well organized", "From booking to follow-up."],
        ["Kind and polite", "A courteous welcome from the whole team."]
      ],
      shots: ["Treatment room", "Inside Elegantry Mall", "Reception"],
      door: "Elegantry Mall from outside"
    },
    "starla": {
      name: "Starla Dental Clinic", tagline: "Dental clinic in New Cairo",
      city: "New Cairo", address: "Town Square Mall, 2nd floor, Clinic 18",
      hero: "Your comfort first, then your smile",
      intro: "Implants, braces and whitening, with a friendly team that explains every step, in Town Square Mall, New Cairo.",
      servicesTitle: "From immediate implants to a brighter smile",
      face: "From our team",
      doctors: [["Dr. Mohamed El Sawy"]],
      about: {
        lead: "Decay does not always hurt, so don't wait for pain",
        text: "On our page we share the signs that help you spot decay early, because it is easier to treat at the start.",
        points: [
          ["Every instrument in its place", "We take care of the small details before you sit in the chair."],
          ["Coming from abroad?", "Patients from different countries visit us. Tell us your travel dates when you book."]
        ]
      },
      services: [
        ["Immediate implants", "In some cases we place the implant on the same day as the extraction. The check-up shows if it suits you."],
        ["Braces", "To straighten your teeth or correct your bite, with an orthodontic team that follows you step by step."],
        ["Teeth whitening", "If you want lighter teeth, for an occasion or just for yourself."]
      ],
      said: [
        ["A friendly team", "A smile from reception to the end of your visit."],
        ["Calm explanations", "You know what we will do before we start."],
        ["A clean clinic", "Clean and sterile at every visit."]
      ],
      shots: ["Treatment room", "From our team", "Clinic equipment"],
      branches: [["Second number", "For bookings and questions"]]
    },
    "microscopic": {
      name: "Microscopic Dental Clinic", tagline: "Dr. Mohamed ElSaeed",
      city: "New Cairo", address: "Medical Park 2, Clinic 106, opposite New Cairo Court",
      hero: "Give your natural tooth another chance",
      intro: "Root canal treatment with a consultant who holds a doctorate in this specialty, in Medical Park, New Cairo.",
      servicesTitle: "Precise root canal treatment, and care for your teeth",
      doctors: [["Dr. Mohamed ElSaeed", "Consultant dentist, doctorate in root canal treatment"]],
      about: {
        lead: "Had a root canal before, and the pain came back?",
        text: "Repeat root canal treatment is one of the delicate cases we see. We examine the tooth and tell you its chance of being saved before thinking about extraction.",
        points: [
          ["We check on you after your visit", "We follow up with you in the days after treatment."],
          ["Modern equipment", "It helps us work precisely on difficult root canals."]
        ]
      },
      services: [
        ["Root canal treatment", "Constant pain, or pain that gets worse with hot and cold? We treat the nerve so you can keep your tooth."],
        ["Scaling and polishing", "If you notice yellowing or bleeding gums."],
        ["Repeat root canal treatment", "For a tooth that was treated before and hurts again, or has inflammation around it."]
      ],
      said: [
        ["On-time appointments", "We do our best to see you at the time you booked."],
        ["Clean and sterile", "A clean clinic, and sterilized instruments for every patient."],
        ["Careful work", "We give every tooth the time and focus it needs."]
      ],
      shots: ["Treatment room", ""],
      door: "The clinic sign on the door",
      branches: [["Second number", "For bookings and questions"]]
    },
    "bridge": {
      name: "The Bridge Dental Center", tagline: "Dental center in Maadi",
      city: "Maadi", address: "41 Street 218, West Sarayat",
      hero: "Let's get you to a smile you feel good about",
      intro: "Implants, veneers, braces and root canal treatment, for you and your children, in Sarayat El Maadi.",
      servicesTitle: "Implants, cosmetic dentistry and braces, in one center",
      doctors: [["Dr. Abdullah Akkad", "Dental medicine and surgery"]],
      about: {
        lead: "Everything your teeth need, without moving between clinics",
        text: "From white fillings and root canals to surgery and implants, and from your children's teeth to your braces.",
        points: [
          ["We follow up after treatment", "We check on you after implants and surgery, and set your follow-up visits with you."],
          ["A warm place", "A comfortable reception where you can relax before your appointment."]
        ]
      },
      services: [
        ["Dental implants", "For one or more missing teeth you want to replace with fixed ones."],
        ["Veneers and Hollywood smile", "For the shape and color of your front teeth."],
        ["Clear aligners or white braces", "To straighten your teeth without drawing attention to your braces."],
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your tooth."]
      ],
      said: [
        ["Experience with implants", "We plan your case carefully and follow it with you after the implant is fitted."],
        ["Clean and sterile", "Sterilized instruments and a tidy place."],
        ["On-time appointments", "We do our best to see you at the time you booked."]
      ],
      shots: ["Reception", "Treatment room", ""],
      door: "The center's sign on Street 218"
    },
    "omarfarouk": {
      name: "Dr Omar Farouk's Dental Clinic", tagline: "Dental clinic in Dahab",
      full: "Dr Omar Farouk's Dental Clinic, Dahab",
      city: "Dahab", address: "Mashraba, next to the Sphinx Hotel",
      hero: "Enjoy Dahab. Leave your teeth to us.",
      intro: "Dental care for visitors and residents of Dahab. Message us on WhatsApp and tell us when you travel.",
      servicesTitle: "Treatment that fits your days in Dahab",
      doctors: [["Dr. Omar Farouk", "Dentistry, Cairo University"]],
      about: {
        lead: "Visiting or living here, we start with what your tooth needs today",
        text: "We check the tooth, explain what we see and what can be done, and then you choose what suits you.",
        points: [
          ["Leaving soon?", "Tell us your travel date when you book, so we know what can be done before it."],
          ["German certificate in implants", "Dr. Omar is a member of the German implant association, DGZI."],
          ["Dental laser", "We use it in treatment when it suits your case."]
        ]
      },
      services: [
        ["Dental implants", "For a missing tooth you want to replace with a fixed one."],
        ["Veneers", "For teeth that changed color or shape. We explain the difference between composite and ceramic."],
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your tooth."],
        ["Cleaning and gum care", "For tartar build-up, or gums that bleed when you brush."]
      ],
      said: [
        ["Seen quickly", "We do our best to fit you in soon, especially if you are travelling."],
        ["A relaxed visit", "We talk things through calmly and look after your comfort."],
        ["Clear answers", "We take our time with you and answer your questions."]
      ],
      shots: ["Clinic entrance", "Treatment chair", "Certificates at the clinic"],
      door: "The clinic sign from the street"
    },
    "hident": {
      name: "Hi Dent", tagline: "Dr. Ashraf Kamel Refaat clinics",
      city: "Cairo", address: "Gateway Mall, Clinic D1, Al Rehab, New Cairo",
      hero: "More than 35 years in dental implants",
      intro: "Implants, cosmetic and general dentistry with Dr. Ashraf Kamel and his team, in Roxy and Al Rehab.",
      servicesTitle: "From a single tooth to a full smile",
      face: "The Hi Dent team", hoursOf: "Al Rehab",
      doctors: [
        ["Dr. Ashraf Kamel Refaat", "Consultant in implants, cosmetic dentistry and oral surgery", "Member of the American Academy of Implant Dentistry."],
        ["Dr. Tony Ashraf", "Dental and oral surgeon"]
      ],
      about: {
        lead: "In Egypt for a short time? We plan your treatment around your travel dates",
        text: "Tell us when you travel when you book. After the check-up we explain what can be done in your time, and what needs another visit.",
        points: [
          ["Old implants no longer firm?", "We check them and the bone around them, then suggest a clear plan."],
          ["Omega Dental Lab", "Our own lab makes your restorations, so we follow their shape and color closely."]
        ]
      },
      services: [
        ["Dental implants", "For one or more missing teeth, or old implants that need a solution."],
        ["Veneers", "For teeth that changed color or shape, and a smile that suits you."],
        ["Crowns and bridges", "For a weak or broken tooth that needs protection."],
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your tooth."]
      ],
      said: [
        ["Clean, and you will notice", "We look after it from reception to the treatment room."],
        ["Patient and caring", "We listen first, then answer all your questions."],
        ["Comfortable throughout", "We work carefully and make sure you are at ease."]
      ],
      shots: ["Treatment room", "Reception", "Roxy branch door"],
      door: "Al Rehab branch entrance",
      branches: [["Roxy branch", "80 El Khalifa El Maamoun St, Heliopolis"]]
    },
    "manar": {
      name: "Dr. Manar Hassan Dental Care", tagline: "Dental clinic in Hurghada",
      city: "Hurghada", address: "El Nasr St, Police Buildings, beside Abou Hetta Cars",
      hero: "Dental care in Hurghada, explained in clear English",
      intro: "For visitors, residents and families, on El Nasr Street, with a play area for children.",
      servicesTitle: "Care for everyone in the family",
      doctors: [["Dr. Manar Hassan", "Dentistry, Alexandria University"]],
      about: {
        lead: "We take our time to examine you, then give you our honest advice",
        text: "We examine your teeth carefully and explain what you need now and what can wait.",
        points: [
          ["Visiting Hurghada?", "We speak clear English. Tell us your travel date when you book."],
          ["A play area for children", "Your child plays until it is their turn, so the visit starts calmly."]
        ]
      },
      services: [
        ["Children's dentistry", "For your child's first check-up, regular follow-up or a fluoride session."],
        ["Dental implants", "For a missing tooth you want to replace with a fixed one."],
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your tooth."],
        ["Fillings", "For early decay, or an old filling that needs changing."]
      ],
      said: [
        ["Clear English", "We explain every step to our visitors in words they understand."],
        ["A thorough check-up", "We examine carefully before we suggest any treatment."],
        ["A kind team", "We welcome you with a smile and look after you until you leave."]
      ],
      shots: ["Reception", "Children's play area", "Waiting area", "The doctor's office"]
    },
    "teethology": {
      name: "Teethology Clinics", tagline: "Dr. Mahmoud Moussa",
      city: "Zamalek", address: "5 Brazil Street",
      hero: "Calm dental care in Zamalek",
      intro: "Implants, crowns and root canal treatment, with modern equipment and appointments we keep, on Brazil Street.",
      servicesTitle: "Treatment that gives your tooth back its shape and function",
      doctors: [["Dr. Mahmoud Moussa"]],
      about: {
        lead: "An easy visit, from reception to the last step",
        text: "A clear appointment, a tidy place and a dentist who explains each step. That is how we like your visit to be.",
        points: [
          ["We follow up after treatment", "We check on you after your visit and agree on what you need next."],
          ["Your children too", "We are patient with them, so that seeing the dentist becomes something normal."]
        ]
      },
      services: [
        ["Dental implants", "For a missing tooth you want to replace with a fixed one."],
        ["Dental crowns", "For a weak or broken tooth that needs protection."],
        ["Root canal treatment", "For nerve pain or deep decay, so you can keep your tooth."]
      ],
      said: [
        ["Skilled hands", "Careful work and a kind manner."],
        ["Modern equipment", "We use it for check-ups and treatment."],
        ["On time", "We do our best to keep to our appointments, so you don't wait."]
      ],
      shots: ["", "At work", "Reception"]
    }
  }
};

/* العيادة نفسها بنصوص إنجليزي. تستخدمها content.js و admin.html في المتصفح و middleware.js على Vercel */
globalThis.toEnglish = c => {
  const e = c && EN.clinics[c.slug];
  if (!e) return c;
  return Object.assign({}, c, e, {
    full: e.full || e.name + ", " + e.city,
    shots: (c.shots || []).map(([src, , w, h], i) => [src, e.shots[i] || "", w, h]),
    door: c.door && [c.door[0], e.door],
    face: c.face && [c.face[0], typeof c.face[1] === "number" ? c.face[1] : e.face],
    services: c.services.map(([k], i) => [k, ...e.services[i]]),
    branches: c.branches && c.branches.map(([, , p], i) => [...e.branches[i], p])
  });
};
