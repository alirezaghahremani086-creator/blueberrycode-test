/**
 * Blueberry Code · script.js
 * 1. چندزبانه (فارسی / English / العربية)
 * 2. هدر، نوار پیشرفت، منوی موبایل، بازگشت به بالا
 * 3. انیمیشن‌های ظاهر شدن و مدیریت عکس‌های ناموجود
 * 4. اسلایدر
 * 5. خوشه‌ی بلوبری تعاملی
 */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================================
     1. Dictionary & i18n
     ========================================================================== */
  const T = {
    fa: {
      dir: "rtl",
      title: "Blueberry Code | ایده‌ها را به کد تبدیل می‌کنیم",
      description: "Blueberry Code؛ طراحی سایت، توسعه وب و ساخت تجربه‌های دیجیتال مدرن.",
      menuOpen: "باز کردن منو", menuClose: "بستن منو", backToTop: "بازگشت به بالای صفحه",
      navHome: "خانه", navServices: "خدمات", navPortfolio: "نمونه‌کارها", navSkills: "مهارت‌ها",
      navAbout: "درباره من", navResume: "📄 رزومه من", navCta: "شروع یک پروژه",

      heroBadge: "از ایده تا اجرای حرفه‌ای",
      heroTitle: 'دنیای دیجیتال،<span class="gradient-text line-two">با طعم خلاقیت</span>',
      heroText: "ما در Blueberry Code ایده‌ها را به تجربه‌های دیجیتال تبدیل می‌کنیم؛ از طراحی رابط‌های کاربری چشم‌نواز تا توسعه وب‌سایت‌های سریع، کاربردی و قابل اعتماد.",
      heroBtnWork: "دیدن نمونه‌کارها", heroBtnServices: "کشف خدمات",
      stat1Title: "۴ پروژه", stat1Text: "در ویترین ما",
      stat2Title: "کدنویسی تمیز", stat2Text: "با توجه به جزئیات",
      stat3Title: "طراحی واکنش‌گرا", stat3Text: "برای همه نمایشگرها",
      chip1: "ساخته‌شده با جزئیات", chip2: "ساختارمند و قابل توسعه",
      berryHint: "موس رو تکون بده، کلیک کن تا یه بلوبری بچینی",

      slideTitle1: "ایده‌های متفاوت، <span>تجربه‌های ماندگار</span>",
      slideText1: "طراحی و توسعه وب‌سایت‌هایی که فقط دیده نمی‌شوند؛ در ذهن می‌مانند.",
      slideButton1: "دیدن نمونه‌کارها ↗",
      slideTitle2: "از یک ایده ساده <span>تا یک محصول واقعی</span>",
      slideText2: "تجربه‌ای مدرن، سریع و واکنش‌گرا برای کسب‌وکار شما.",
      slideButton2: "با من در ارتباط باش ↗",

      servicesEyebrow: "چه کاری انجام می‌دهیم؟",
      servicesTitle: 'ترکیب <span class="gradient-text">تکنولوژی و خلاقیت</span>',
      servicesText: "از اولین طرح تا آخرین خط کد، تلاش می‌کنیم محصولی بسازیم که هم زیبا باشد و هم واقعاً به کار بیاید.",
      service1Title: "طراحی رابط کاربری",
      service1Text: "طراحی تجربه‌های ساده، مدرن و چشم‌نواز که استفاده از وب‌سایت را برای مخاطب لذت‌بخش می‌کنند.",
      service2Title: "توسعه وب‌سایت",
      service2Text: "ساخت وب‌سایت‌های سریع و واکنش‌گرا با ساختار مناسب، کدنویسی اصولی و قابلیت توسعه در آینده.",
      service3Title: "بهینه‌سازی و توسعه",
      service3Text: "توجه به سرعت، تجربه موبایل، ساختار صفحات و جزئیاتی که کیفیت نهایی محصول را بهتر می‌کنند.",

      portfolioEyebrow: "ویترین پروژه‌ها",
      portfolioTitle: 'چند تکه از دنیای <span class="gradient-text">Blueberry</span>',
      portfolioText: "هر پروژه یک داستان متفاوت دارد. اینجا می‌توانی نگاهی به کارهایی بیندازی که ساخته‌ایم.",
      viewSite: "مشاهده سایت",
      p1Cat: "فروشگاه و کافه",
      p1Text: "پروژه‌ای با حال‌وهوای کافه؛ برای نمایش محصولات و ساخت تجربه‌ای دلنشین و ساده برای کاربران.",
      p2Cat: "پلتفرم دیجیتال",
      p2Text: "پروژه‌ای در فضای ابزارهای دیجیتال و معامله‌گری، با تمرکز بر دسترسی راحت و نمایش منظم اطلاعات.",
      p3Cat: "وب‌سایت صنعتی",
      p3Text: "معرفی دستگاه‌های خشک‌کن زعفران طوس با تمرکز بر معرفی محصولات، طراحی صنعتی و تجربه کاربری.",
      p4Cat: "نرم‌افزار مدیریتی",
      p4Title: "سیستم حسابداری تعمیرگاه موبایل",
      p4Sub: "مدیریت تعمیرات، حساب مشتریان و گزارش‌های مالی",
      p4Pill1: "📱 پذیرش تعمیرات", p4Pill2: "💰 حسابداری", p4Pill3: "📊 گزارش‌گیری",
      p4Text: "نرم‌افزاری جامع برای مدیریت سفارش‌های تعمیر، ثبت اطلاعات مشتریان، پیگیری وضعیت دستگاه‌ها، محاسبه هزینه قطعات و اجرت، ثبت پرداخت‌ها و مدیریت حساب‌های مالی تعمیرگاه.",
      p4Status: "پروژه اختصاصی",

      processEyebrow: "از ایده تا انتشار",
      processTitle: 'مسیر ساخت یک <span class="gradient-text">تجربه خوب</span>',
      processText: "یک روند روشن کمک می‌کند ایده‌ها به محصولی قابل استفاده تبدیل شوند.",
      step1Title: "شناخت ایده", step1Text: "هدف، نیازها و مخاطبان پروژه را مشخص می‌کنیم.",
      step2Title: "طراحی تجربه", step2Text: "ساختار صفحات و ظاهر محصول را با دقت شکل می‌دهیم.",
      step3Title: "توسعه و اجرا", step3Text: "طراحی را با کد تمیز و ساختار مناسب پیاده‌سازی می‌کنیم.",
      step4Title: "بررسی نهایی", step4Text: "نمایش در دستگاه‌های مختلف را بررسی و جزئیات را اصلاح می‌کنیم.",

      skillsEyebrow: "ابزارهای ما",
      skillsTitle: 'ساخته‌شده با <span class="gradient-text">تکنولوژی مناسب</span>',
      skillsText: "ابزارها را متناسب با نیاز پروژه انتخاب می‌کنیم، نه فقط برای استفاده از ابزارهای جدید.",
      skillsIntroTitle: 'از رابط کاربری تا <span class="gradient-text">سمت سرور</span>',
      skillsIntroText: "تمرکز ما بر ساخت وب‌سایت‌هایی است که ظاهر حرفه‌ای را با ساختار فنی قابل اتکا ترکیب می‌کنند.",
      skillsNote: "طراحی واکنش‌گرا، ساختار منظم و توجه به جزئیات",

      aboutEyebrow: "آشنایی با سازنده Blueberry Code",
      aboutHeading: 'یک ذهن خلاق، هزاران <span class="gradient-text">ایده</span>',
      aboutIntro: "هر خط کد فرصتی است برای ساختن چیزی بهتر؛ با یادگیری مداوم، تجربه و توجه به جزئیات.",
      aboutName: "علیرضا قهرمانی",
      aboutRole: "برنامه‌نویس فول‌استک · طراح و توسعه‌دهنده وب",
      aboutText: "من علیرضا قهرمانی هستم؛ برنامه‌نویس فول‌استک علاقه‌مند به ساخت وب‌سایت‌های مدرن، سریع و واکنش‌گرا. از طراحی تجربه کاربری و پیاده‌سازی رابط‌های جذاب تا توسعه سمت سرور و پایگاه داده، تلاش می‌کنم ایده‌ها را به محصولاتی کاربردی، قابل توسعه و خوش‌ساخت تبدیل کنم.",
      ratingFrontend: "طراحی و رابط کاربری", ratingBackend: "توسعه سمت سرور", ratingResponsive: "طراحی واکنش‌گرا",
      tagWeb: "طراحی وب", tagSoftware: "توسعه نرم‌افزار", tagLearning: "یادگیری مداوم", tagCreative: "خلاقیت",

      contactEyebrow: "ایده بعدی از تو شروع می‌شود",
      contactHeading: 'بیایید چیزی <span class="gradient-text">جذاب بسازیم</span>',
      contactText: "برای همکاری، طراحی سایت یا توسعه یک ایده دیجیتال با من در ارتباط باش. خوشحال می‌شوم درباره پروژه‌ات صحبت کنیم.",
      emailMe: "ایمیل به من", callMe: "تماس با من", emailLabel: "ایمیل", phoneLabel: "تلفن",

      footerText: "ساخته‌شده با خلاقیت و کد.", footerTech: "تکنولوژی‌ها", footerContact: "ارتباط"
    },

    en: {
      dir: "ltr",
      title: "Blueberry Code | Turning Ideas into Code",
      description: "Blueberry Code: web design, web development and modern digital experiences.",
      menuOpen: "Open menu", menuClose: "Close menu", backToTop: "Back to top",
      navHome: "Home", navServices: "Services", navPortfolio: "Portfolio", navSkills: "Skills",
      navAbout: "About", navResume: "📄 My Resume", navCta: "Start a Project",

      heroBadge: "From idea to polished launch",
      heroTitle: 'The digital world,<span class="gradient-text line-two">with a taste of creativity</span>',
      heroText: "At Blueberry Code we turn ideas into digital experiences: from eye-catching interfaces to fast, practical and reliable websites.",
      heroBtnWork: "See the work", heroBtnServices: "Explore services",
      stat1Title: "4 projects", stat1Text: "in the showcase",
      stat2Title: "Clean code", stat2Text: "obsessed with detail",
      stat3Title: "Responsive", stat3Text: "on every screen",
      chip1: "Crafted in detail", chip2: "Structured & scalable",
      berryHint: "Move your cursor, click to pick a berry",

      slideTitle1: "Different ideas, <span>lasting experiences</span>",
      slideText1: "Websites that aren't just seen, they're remembered.",
      slideButton1: "See the work ↗",
      slideTitle2: "From a simple idea <span>to a real product</span>",
      slideText2: "A modern, fast and responsive experience for your business.",
      slideButton2: "Get in touch ↗",

      servicesEyebrow: "What we do",
      servicesTitle: 'Where <span class="gradient-text">technology meets creativity</span>',
      servicesText: "From the first sketch to the last line of code, we build products that look great and actually work.",
      service1Title: "UI Design",
      service1Text: "Simple, modern and beautiful experiences that make using a website a pleasure.",
      service2Title: "Web Development",
      service2Text: "Fast, responsive websites with solid structure, clean code and room to grow.",
      service3Title: "Optimization",
      service3Text: "Speed, mobile experience, page structure and the details that lift the final product.",

      portfolioEyebrow: "Project showcase",
      portfolioTitle: 'A few bites of the <span class="gradient-text">Blueberry</span> world',
      portfolioText: "Every project has its own story. Here's a look at what we've built.",
      viewSite: "Visit site",
      p1Cat: "Shop & Café",
      p1Text: "A cozy café website for showcasing products and creating a simple, delightful experience.",
      p2Cat: "Digital Platform",
      p2Text: "A trading tools platform focused on easy access and clearly organized information.",
      p3Cat: "Industrial Website",
      p3Text: "Showcasing Toos saffron dryers with a focus on products, industrial design and user experience.",
      p4Cat: "Management Software",
      p4Title: "Mobile Repair Accounting System",
      p4Sub: "Repairs, customer accounts and financial reports",
      p4Pill1: "📱 Repair intake", p4Pill2: "💰 Accounting", p4Pill3: "📊 Reports",
      p4Text: "All-in-one software for managing repair orders, customer records, device status, parts and labor costs, payments and the shop's finances.",
      p4Status: "Private project",

      processEyebrow: "From idea to launch",
      processTitle: 'How a <span class="gradient-text">great experience</span> gets built',
      processText: "A clear process turns ideas into products people can use.",
      step1Title: "Discover", step1Text: "We define the goals, needs and audience of the project.",
      step2Title: "Design", step2Text: "We carefully shape page structure and visual style.",
      step3Title: "Build", step3Text: "We implement the design with clean, well-structured code.",
      step4Title: "Polish", step4Text: "We test on every device and refine the details.",

      skillsEyebrow: "Our toolbox",
      skillsTitle: 'Built with the <span class="gradient-text">right technology</span>',
      skillsText: "We pick tools for what the project needs, not just because they're new.",
      skillsIntroTitle: 'From interface to <span class="gradient-text">server side</span>',
      skillsIntroText: "We build websites that pair a professional look with a dependable technical foundation.",
      skillsNote: "Responsive design, tidy structure, attention to detail",

      aboutEyebrow: "Meet the maker of Blueberry Code",
      aboutHeading: 'One creative mind, a thousand <span class="gradient-text">ideas</span>',
      aboutIntro: "Every line of code is a chance to build something better, through constant learning, experience and care for detail.",
      aboutName: "Alireza Ghahremani",
      aboutRole: "Full-Stack Developer · Web Designer & Developer",
      aboutText: "I'm Alireza Ghahremani, a full-stack developer who loves building modern, fast and responsive websites. From UX design and engaging interfaces to back-end and database development, I turn ideas into practical, scalable and well-crafted products.",
      ratingFrontend: "UI & Design", ratingBackend: "Back-end Development", ratingResponsive: "Responsive Design",
      tagWeb: "Web Design", tagSoftware: "Software Development", tagLearning: "Lifelong Learning", tagCreative: "Creativity",

      contactEyebrow: "Your next idea starts here",
      contactHeading: 'Let\'s build something <span class="gradient-text">remarkable</span>',
      contactText: "For collaborations, web design or bringing a digital idea to life, get in touch. I'd love to hear about your project.",
      emailMe: "Email me", callMe: "Call me", emailLabel: "Email", phoneLabel: "Phone",

      footerText: "Made with creativity and code.", footerTech: "Technologies", footerContact: "Contact"
    },

    ar: {
      dir: "rtl",
      title: "Blueberry Code | نحوّل الأفكار إلى كود",
      description: "Blueberry Code: تصميم المواقع، تطوير الويب وبناء تجارب رقمية حديثة.",
      menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة", backToTop: "العودة إلى الأعلى",
      navHome: "الرئيسية", navServices: "الخدمات", navPortfolio: "الأعمال", navSkills: "المهارات",
      navAbout: "من أنا", navResume: "📄 سيرتي الذاتية", navCta: "ابدأ مشروعاً",

      heroBadge: "من الفكرة إلى التنفيذ الاحترافي",
      heroTitle: 'العالم الرقمي،<span class="gradient-text line-two">بنكهة الإبداع</span>',
      heroText: "في Blueberry Code نحوّل الأفكار إلى تجارب رقمية؛ من تصميم واجهات جذابة إلى تطوير مواقع سريعة وعملية وموثوقة.",
      heroBtnWork: "شاهد الأعمال", heroBtnServices: "اكتشف الخدمات",
      stat1Title: "٤ مشاريع", stat1Text: "في معرض أعمالنا",
      stat2Title: "كود نظيف", stat2Text: "مع اهتمام بالتفاصيل",
      stat3Title: "تصميم متجاوب", stat3Text: "لجميع الشاشات",
      chip1: "مصنوع بعناية", chip2: "منظم وقابل للتوسع",
      berryHint: "حرّك المؤشر، وانقر لتقطف حبة توت",

      slideTitle1: "أفكار مختلفة، <span>تجارب لا تُنسى</span>",
      slideText1: "مواقع لا تُرى فحسب، بل تبقى في الذاكرة.",
      slideButton1: "شاهد الأعمال ↗",
      slideTitle2: "من فكرة بسيطة <span>إلى منتج حقيقي</span>",
      slideText2: "تجربة حديثة وسريعة ومتجاوبة لأعمالك.",
      slideButton2: "تواصل معي ↗",

      servicesEyebrow: "ماذا نقدّم؟",
      servicesTitle: 'مزيج من <span class="gradient-text">التقنية والإبداع</span>',
      servicesText: "من أول رسم إلى آخر سطر برمجي، نسعى لبناء منتج جميل ومفيد حقاً.",
      service1Title: "تصميم واجهات المستخدم",
      service1Text: "تجارب بسيطة وحديثة وجذابة تجعل استخدام الموقع ممتعاً للزائر.",
      service2Title: "تطوير المواقع",
      service2Text: "مواقع سريعة ومتجاوبة ببنية سليمة وكود احترافي وقابلية للتطوير مستقبلاً.",
      service3Title: "التحسين والتطوير",
      service3Text: "الاهتمام بالسرعة وتجربة الجوال وبنية الصفحات والتفاصيل التي ترفع جودة المنتج.",

      portfolioEyebrow: "معرض المشاريع",
      portfolioTitle: 'لمحات من عالم <span class="gradient-text">Blueberry</span>',
      portfolioText: "لكل مشروع قصته الخاصة. إليك نظرة على ما صنعناه.",
      viewSite: "زيارة الموقع",
      p1Cat: "متجر ومقهى",
      p1Text: "موقع بأجواء المقهى لعرض المنتجات وتقديم تجربة بسيطة ومريحة للمستخدمين.",
      p2Cat: "منصة رقمية",
      p2Text: "منصة لأدوات التداول الرقمية تركّز على سهولة الوصول وعرض المعلومات بشكل منظم.",
      p3Cat: "موقع صناعي",
      p3Text: "تعريف بمجففات الزعفران من طوس مع التركيز على المنتجات والتصميم الصناعي وتجربة المستخدم.",
      p4Cat: "برنامج إداري",
      p4Title: "نظام محاسبة لمحل صيانة الجوالات",
      p4Sub: "إدارة الصيانة وحسابات العملاء والتقارير المالية",
      p4Pill1: "📱 استلام الأجهزة", p4Pill2: "💰 المحاسبة", p4Pill3: "📊 التقارير",
      p4Text: "برنامج شامل لإدارة طلبات الصيانة، وتسجيل بيانات العملاء، ومتابعة حالة الأجهزة، وحساب تكلفة القطع والأجور، وتسجيل المدفوعات وإدارة الحسابات المالية.",
      p4Status: "مشروع خاص",

      processEyebrow: "من الفكرة إلى الإطلاق",
      processTitle: 'رحلة بناء <span class="gradient-text">تجربة رائعة</span>',
      processText: "مسار واضح يحوّل الأفكار إلى منتج قابل للاستخدام.",
      step1Title: "فهم الفكرة", step1Text: "نحدد أهداف المشروع واحتياجاته وجمهوره.",
      step2Title: "تصميم التجربة", step2Text: "نشكّل بنية الصفحات ومظهر المنتج بعناية.",
      step3Title: "التطوير والتنفيذ", step3Text: "ننفّذ التصميم بكود نظيف وبنية مناسبة.",
      step4Title: "المراجعة النهائية", step4Text: "نختبر العرض على مختلف الأجهزة ونصقل التفاصيل.",

      skillsEyebrow: "أدواتنا",
      skillsTitle: 'مبني <span class="gradient-text">بالتقنية المناسبة</span>',
      skillsText: "نختار الأدوات حسب حاجة المشروع، لا لمجرد أنها جديدة.",
      skillsIntroTitle: 'من الواجهة إلى <span class="gradient-text">جانب الخادم</span>',
      skillsIntroText: "نركّز على بناء مواقع تجمع بين المظهر الاحترافي والبنية التقنية الموثوقة.",
      skillsNote: "تصميم متجاوب، بنية منظمة، واهتمام بالتفاصيل",

      aboutEyebrow: "تعرّف على صانع Blueberry Code",
      aboutHeading: 'عقل مبدع، وآلاف <span class="gradient-text">الأفكار</span>',
      aboutIntro: "كل سطر برمجي فرصة لصنع شيء أفضل؛ بالتعلّم المستمر والخبرة والاهتمام بالتفاصيل.",
      aboutName: "علي رضا قهرماني",
      aboutRole: "مطوّر Full-Stack · مصمم ومطوّر ويب",
      aboutText: "أنا علي رضا قهرماني، مطوّر Full-Stack شغوف ببناء مواقع حديثة وسريعة ومتجاوبة. من تصميم تجربة المستخدم والواجهات الجذابة إلى تطوير الخادم وقواعد البيانات، أسعى لتحويل الأفكار إلى منتجات عملية وقابلة للتوسع ومتقنة الصنع.",
      ratingFrontend: "التصميم وواجهة المستخدم", ratingBackend: "تطوير الخادم", ratingResponsive: "التصميم المتجاوب",
      tagWeb: "تصميم الويب", tagSoftware: "تطوير البرمجيات", tagLearning: "التعلّم المستمر", tagCreative: "الإبداع",

      contactEyebrow: "فكرتك القادمة تبدأ من هنا",
      contactHeading: 'لنصنع شيئاً <span class="gradient-text">مميزاً</span>',
      contactText: "للتعاون أو تصميم موقع أو تطوير فكرة رقمية، تواصل معي. يسعدني أن نتحدث عن مشروعك.",
      emailMe: "راسلني", callMe: "اتصل بي", emailLabel: "البريد", phoneLabel: "الهاتف",

      footerText: "صُنع بالإبداع والكود.", footerTech: "التقنيات", footerContact: "تواصل"
    }
  };

  /* ---- کلیدهای صفحه‌ی رزومه و پروفایل هدر ---- */
  const TX = {
    fa: { heroRole: "برنامه‌نویس فول‌استک", rsEyebrow: "رزومه‌ی تعاملی", rsTitle: 'کد، گواهی، <span class="gradient-text">و نتیجه</span>', rsIntro: "من علیرضا هستم، برنامه‌نویس فول‌استک و بنیان‌گذار تیم Blueberry Code. اینجا خلاصه‌ی مهارت‌ها، پروژه‌های موفق و گواهینامه‌هامه؛ بی‌مقدمه.", rsDownload: "دانلود PDF", rsContact: "ارتباط با من",
      rsSkillsEyebrow: "توانایی‌ها", rsSkillsTitle: 'ابزارهایی که <span class="gradient-text">هر روز</span> باهاشون کار می‌کنم', rsBarLabel: "سطح تسلط",
      rsWinEyebrow: "دستاوردها", rsWinTitle: 'پروژه‌هایی که <span class="gradient-text">به نتیجه رسیدن</span>',
      rsCertEyebrow: "گواهینامه‌ها", rsCertTitle: '۵ مدرک، <span class="gradient-text">یک مسیر</span>', rsCertHint: "روی هر کارت بچرخون", rsCertView: "مشاهده‌ی مدرک",
      rsTimeEyebrow: "مسیر", rsTimeTitle: 'از فریلنسری تا <span class="gradient-text">بنیان‌گذاری Blueberry Code</span>',
      rsEnd: "قدم بعدی: هر پروژه‌ای که تا آخرش برسه، یه داستان خوب می‌شه.", rsCta: "پروژه‌ات رو بفرست" },
    en: { heroRole: "Full-Stack Developer", rsEyebrow: "Interactive resume", rsTitle: 'Code, certs, <span class="gradient-text">results</span>', rsIntro: "I'm Alireza, a full-stack developer and founder of the Blueberry Code team. Here's the short version: skills, shipped projects and certificates. No fluff.", rsDownload: "Download PDF", rsContact: "Get in touch",
      rsSkillsEyebrow: "Strengths", rsSkillsTitle: 'Tools I <span class="gradient-text">use every day</span>', rsBarLabel: "Proficiency",
      rsWinEyebrow: "Achievements", rsWinTitle: 'Projects that <span class="gradient-text">actually shipped</span>',
      rsCertEyebrow: "Certificates", rsCertTitle: '5 certs, <span class="gradient-text">one path</span>', rsCertHint: "Hover a card", rsCertView: "View certificate",
      rsTimeEyebrow: "Path", rsTimeTitle: 'From freelancer to <span class="gradient-text">founder of Blueberry Code</span>',
      rsEnd: "Next up: every project I finish is another good story.", rsCta: "Send me your project" },
    ar: { heroRole: "مطوّر Full-Stack", rsEyebrow: "سيرة تفاعلية", rsTitle: 'كود، شهادات، <span class="gradient-text">ونتائج</span>', rsIntro: "أنا علي رضا، مطوّر Full-Stack ومؤسس فريق Blueberry Code. هذه نسخة مختصرة: المهارات والمشاريع المنجزة والشهادات. بلا حشو.", rsDownload: "تحميل PDF", rsContact: "تواصل معي",
      rsSkillsEyebrow: "المهارات", rsSkillsTitle: 'أدوات أعمل بها <span class="gradient-text">كل يوم</span>', rsBarLabel: "مستوى الإتقان",
      rsWinEyebrow: "الإنجازات", rsWinTitle: 'مشاريع <span class="gradient-text">وصلت إلى الإطلاق</span>',
      rsCertEyebrow: "الشهادات", rsCertTitle: '٥ شهادات، <span class="gradient-text">مسار واحد</span>', rsCertHint: "مرّر المؤشر فوق البطاقة", rsCertView: "عرض الشهادة",
      rsTimeEyebrow: "المسار", rsTimeTitle: 'من العمل الحر إلى <span class="gradient-text">تأسيس Blueberry Code</span>',
      rsEnd: "التالي: كل مشروع أنهيه قصة جديدة تستحق.", rsCta: "أرسل مشروعك" }
  };
  Object.keys(TX).forEach(l => Object.assign(T[l], TX[l]));
  const TX2 = {
    fa: { rsChipCerts: "گواهینامه", rsChipProjects: "پروژه‌ی منتشرشده", rsChipStack: "ستون اصلی" },
    en: { rsChipCerts: "certificates", rsChipProjects: "shipped projects", rsChipStack: "core stack" },
    ar: { rsChipCerts: "شهادات", rsChipProjects: "مشاريع منجزة", rsChipStack: "التقنية الأساسية" }
  };
  Object.keys(TX2).forEach(l => Object.assign(T[l], TX2[l]));
  const TX3 = {
    fa: { sgLabel: "امتیاز بهینه‌سازی", sgHint: "روی عدد کلیک کن تا بوست بشه" },
    en: { sgLabel: "Optimization score", sgHint: "Click the number to boost it" },
    ar: { sgLabel: "نقاط التحسين", sgHint: "انقر على الرقم لتعزيزه" }
  };
  Object.keys(TX3).forEach(l => Object.assign(T[l], TX3[l]));
  /* ---- بخش مدار تکنولوژی‌ها ---- */
  const TX4 = {
    fa: { techHint: "روی هر سیاره کلیک کن", techTabAll: "همه", techTabFront: "فرانت‌اند", techTabBack: "بک‌اند", techTabData: "دیتا و ابزار", techLevel: "سطح تسلط" },
    en: { techHint: "Click any planet", techTabAll: "All", techTabFront: "Front end", techTabBack: "Back end", techTabData: "Data & tools", techLevel: "Proficiency" },
    ar: { techHint: "انقر على أي كوكب", techTabAll: "الكل", techTabFront: "الواجهة", techTabBack: "الخادم", techTabData: "البيانات والأدوات", techLevel: "مستوى الإتقان" }
  };
  Object.keys(TX4).forEach(l => Object.assign(T[l], TX4[l]));
  /* ---- نمونه‌کارها و بخش تماس ---- */
  const TX5 = {
    fa: { pfLive: "آنلاین", pfVisit: "ببین", mkToday: "تعمیرات امروز", mkIncome: "درآمد ماه", mkDone: "تحویل به‌موقع", mkReady: "آماده", mkFixing: "در حال تعمیر",
          cxStatus: "آماده‌ی پروژه‌ی جدید", cxAsk: "چی می‌خوای بسازیم؟", cxT1: "وب‌سایت شرکتی", cxT2: "فروشگاه اینترنتی", cxT3: "وب‌اپلیکیشن", cxT4: "نرم‌افزار مدیریتی", cxT5: "بازطراحی سایت",
          cxSendMail: "ارسال با ایمیل", cxCopy: "کپی پیام برای تلگرام و روبیکا", cxOr: "یا مستقیم پیام بده", cxCopyTip: "کپی" },
    en: { pfLive: "Live", pfVisit: "Visit", mkToday: "Repairs today", mkIncome: "Monthly revenue", mkDone: "On-time delivery", mkReady: "Ready", mkFixing: "In repair",
          cxStatus: "Open for new projects", cxAsk: "What should we build?", cxT1: "Company website", cxT2: "Online store", cxT3: "Web app", cxT4: "Management software", cxT5: "Website redesign",
          cxSendMail: "Send by email", cxCopy: "Copy message for Telegram & Rubika", cxOr: "Or message me directly", cxCopyTip: "Copy" },
    ar: { pfLive: "مباشر", pfVisit: "زيارة", mkToday: "صيانة اليوم", mkIncome: "دخل الشهر", mkDone: "تسليم في الموعد", mkReady: "جاهز", mkFixing: "قيد الصيانة",
          cxStatus: "متاح لمشاريع جديدة", cxAsk: "ماذا نبني معاً؟", cxT1: "موقع شركة", cxT2: "متجر إلكتروني", cxT3: "تطبيق ويب", cxT4: "برنامج إداري", cxT5: "إعادة تصميم موقع",
          cxSendMail: "إرسال بالبريد", cxCopy: "نسخ الرسالة لتيليجرام وروبيكا", cxOr: "أو راسلني مباشرة", cxCopyTip: "نسخ" }
  };
  Object.keys(TX5).forEach(l => Object.assign(T[l], TX5[l]));
  /* ---- درباره من، بازی شکار باگ و رزومه ---- */
  const TX6 = {
    fa: { abFounder: "بنیان‌گذار Blueberry Code", abTab1: "کی‌ام؟", abTab2: "چی می‌سازم", abTab3: "چطور کار می‌کنم", abTab4: "انگیزه‌ام",
          abIdeaLabel: "ماشین ایده‌سازی Blueberry", abIdeaStart: "روی لامپ بزن تا یه ایده‌ی تازه بگیری ✨", abIdeaCount: "ایده ساختی",
          bhKicker: "بازی کوچیک", bhTitle: 'باگ‌ها رو <span class="gradient-text">شکار کن</span>', bhText: "۱۵ ثانیه وقت داری. هر باگی که توی کد پیدا شد رو بزن، قبل از اینکه فرار کنه!",
          bhTime: "زمان", bhScore: "شکار", bhBest: "رکورد", bhReady: "آماده‌ای؟ باگ‌ها منتظرن…", bhStart: "شروع بازی", bhCaught: "شکار", bhMissed: "فراری", bhAvg: "ثانیه برای هر باگ", bhAgain: "یه دور دیگه", bhHire: "باگ‌ها رو بسپار به ما",
          rsT1Title: "فریلنسر فرانت‌اند", rsT1Text: "سایت، داشبورد و فروشگاه برای کسب‌وکارهای کوچک.",
          rsT2Title: "توسعه‌دهنده فول‌استک", rsT2Text: "ساخت سرویس‌های سمت سرور، پنل‌های مدیریتی و یکپارچه‌سازی با پایگاه داده.",
          rsT3Title: "بنیان‌گذار تیم Blueberry Code 👑", rsT3Text: "تیم Blueberry Code رو راه انداختم؛ طراحی، توسعه و تحویل محصول، از ایده تا لانچ." },
    en: { abFounder: "Founder of Blueberry Code", abTab1: "Who I am", abTab2: "What I build", abTab3: "How I work", abTab4: "What drives me",
          abIdeaLabel: "Blueberry idea machine", abIdeaStart: "Tap the bulb for a fresh idea ✨", abIdeaCount: "ideas sparked",
          bhKicker: "Mini game", bhTitle: 'Hunt the <span class="gradient-text">bugs</span>', bhText: "You've got 15 seconds. Squash every bug that pops up in the code before it escapes!",
          bhTime: "Time", bhScore: "Caught", bhBest: "Best", bhReady: "Ready? The bugs are waiting…", bhStart: "Start game", bhCaught: "caught", bhMissed: "escaped", bhAvg: "sec per bug", bhAgain: "Play again", bhHire: "Leave the bugs to us",
          rsT1Title: "Front-end freelancer", rsT1Text: "Websites, dashboards and stores for small businesses.",
          rsT2Title: "Full-stack developer", rsT2Text: "Back-end services, admin panels and database integrations.",
          rsT3Title: "Founder of the Blueberry Code team 👑", rsT3Text: "I started Blueberry Code: design, development and delivery, from idea to launch." },
    ar: { abFounder: "مؤسس Blueberry Code", abTab1: "من أنا", abTab2: "ماذا أبني", abTab3: "كيف أعمل", abTab4: "ما يحفّزني",
          abIdeaLabel: "آلة أفكار Blueberry", abIdeaStart: "اضغط على المصباح لفكرة جديدة ✨", abIdeaCount: "فكرة أطلقتها",
          bhKicker: "لعبة صغيرة", bhTitle: 'اصطد <span class="gradient-text">الأخطاء</span>', bhText: "لديك ١٥ ثانية. اضرب كل خطأ يظهر في الكود قبل أن يهرب!",
          bhTime: "الوقت", bhScore: "اصطياد", bhBest: "الرقم القياسي", bhReady: "مستعد؟ الأخطاء بانتظارك…", bhStart: "ابدأ اللعب", bhCaught: "اصطياد", bhMissed: "هارب", bhAvg: "ثانية لكل خطأ", bhAgain: "جولة أخرى", bhHire: "اترك الأخطاء لنا",
          rsT1Title: "مستقل في الواجهات", rsT1Text: "مواقع ولوحات تحكم ومتاجر للأعمال الصغيرة.",
          rsT2Title: "مطوّر Full-Stack", rsT2Text: "خدمات الخادم ولوحات الإدارة والتكامل مع قواعد البيانات.",
          rsT3Title: "مؤسس فريق Blueberry Code 👑", rsT3Text: "أسست Blueberry Code: التصميم والتطوير والتسليم، من الفكرة إلى الإطلاق." }
  };
  Object.keys(TX6).forEach(l => Object.assign(T[l], TX6[l]));



  const LANGS = ["fa", "en", "ar"];
  const STORAGE_KEY = "blueberry-language";
  let currentLang = "fa";
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function applyLanguage(lang) {
    currentLang = LANGS.includes(lang) ? lang : "fa";
    const dict = T[currentLang];
    const root = document.documentElement;

    root.lang = currentLang;
    root.dir = dict.dir;
    document.title = dict.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", dict.description);

    // متن‌ها از دیکشنری خود سایت می‌آیند، پس innerHTML امن است و spanهای رنگی حفظ می‌شوند
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    });

    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) backToTopBtn.setAttribute("aria-label", dict.backToTop);
    if (menuToggle) {
      const open = navLinks?.classList.contains("open");
      menuToggle.setAttribute("aria-label", open ? dict.menuClose : dict.menuOpen);
    }

    const select = document.getElementById("languageSelect");
    if (select) select.value = currentLang;

    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("languagechange", { detail: currentLang }));
  }

  const select = document.getElementById("languageSelect");
  let saved = "fa";
  try { saved = localStorage.getItem(STORAGE_KEY) || "fa"; } catch (e) {}
  applyLanguage(saved);
  select?.addEventListener("change", () => applyLanguage(select.value));

  /* ==========================================================================
     2. Header, Scroll Progress, Mobile Menu, Back to Top
     ========================================================================== */
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  let ticking = false;
  function updateScrollUI() {
    const top = window.scrollY || document.documentElement.scrollTop;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (scrollable > 0 ? (top / scrollable) * 100 : 0) + "%";
    header?.classList.toggle("scrolled", top > 25);
    backToTop?.classList.toggle("visible", top > 500);
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(updateScrollUI); ticking = true; }
  }, { passive: true });
  window.addEventListener("resize", updateScrollUI);
  updateScrollUI();

  function setMenu(open) {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? T[currentLang].menuClose : T[currentLang].menuOpen);
    menuToggle.textContent = open ? "✕" : "☰";
  }
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("click", e => {
      if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  }

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ==========================================================================
     3. Reveal Animations & Missing Images
     ========================================================================== */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  document.querySelectorAll(".project-image img").forEach(img => {
    const box = img.closest(".project-image");
    if (!box) return;
    const check = () => box.classList.toggle("image-missing", !img.complete || img.naturalWidth === 0);
    img.addEventListener("load", check);
    img.addEventListener("error", check);
    if (img.complete) check();
  });

  /* ==========================================================================
     4. Banner Slider
     ========================================================================== */
  const slider = document.getElementById("bannerSlider");
  if (slider) {
    const slides = [...slider.querySelectorAll(".banner-slide")];
    const dots = [...slider.querySelectorAll(".slider-dot")];
    const counter = slider.querySelector("#slideCurrent");
    if (slides.length >= 2) {
      let index = 0, timer = null, startX = 0;
      const show = n => {
        index = (n + slides.length) % slides.length;
        slides.forEach((s, i) => { s.classList.toggle("active", i === index); s.setAttribute("aria-hidden", String(i !== index)); });
        dots.forEach((d, i) => { d.classList.toggle("active", i === index); d.setAttribute("aria-current", String(i === index)); });
        if (counter) counter.textContent = String(index + 1).padStart(2, "0");
      };
      const stop = () => { clearInterval(timer); timer = null; };
      const start = () => { stop(); if (!reduceMotion) timer = setInterval(() => show(index + 1), 6000); };
      slider.querySelector(".slider-prev")?.addEventListener("click", () => { show(index - 1); start(); });
      slider.querySelector(".slider-next")?.addEventListener("click", () => { show(index + 1); start(); });
      dots.forEach((d, i) => d.addEventListener("click", () => { show(i); start(); }));
      slider.addEventListener("mouseenter", stop);
      slider.addEventListener("mouseleave", start);
      slider.addEventListener("focusin", stop);
      slider.addEventListener("focusout", start);
      slider.addEventListener("touchstart", e => { startX = e.changedTouches[0].clientX; }, { passive: true });
      slider.addEventListener("touchend", e => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) { show(index + (dx < 0 ? 1 : -1)); start(); }
      }, { passive: true });
      document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
      show(0);
      start();
    }
  }

  /* ==========================================================================
     5. Interactive Blueberry Cluster
     موس بلوبری‌ها را هل می‌دهد، هر کلیک یک بلوبری تازه (یک «کامیت») اضافه می‌کند
     ========================================================================== */
  const stage = document.getElementById("berryStage");
  const canvas = document.getElementById("berryCanvas");
  const countEl = document.getElementById("berryCount");
  const counterBox = stage?.querySelector(".berry-counter");

  if (stage && canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const SKINS = ["#0f3cc0", "#1648d4", "#0a2a8f", "#1f5ae8", "#0b32a8"];
    const MAX_BERRIES = 28;
    let W = 0, H = 0, dpr = 1, berries = [], commits = 0, running = false, t = 0;
    const mouse = { x: -9999, y: -9999 };

    const makeBerry = (x, y, r) => ({
      x, y, r, vx: 0, vy: 0,
      skin: SKINS[Math.floor(Math.random() * SKINS.length)],
      rot: Math.random() * Math.PI * 2,
      spin: 0,
      phase: Math.random() * Math.PI * 2,
      born: 0
    });

    function resize() {
      const rect = stage.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      const scale = Math.min(1, W / 600);
      const count = W < 420 ? 8 : 14;
      berries = [];
      for (let i = 0; i < count; i++) {
        const r = (26 + Math.random() * 42) * scale;
        const b = makeBerry(W * 0.2 + Math.random() * W * 0.6, H * 0.2 + Math.random() * H * 0.6, r);
        b.born = 1;
        berries.push(b);
      }
    }

    function drawBerry(b) {
      const s = 0.3 + 0.7 * easeOut(b.born);
      const r = b.r * s;
      ctx.save();
      ctx.translate(b.x, b.y);

      // سایه نرم
      ctx.fillStyle = "rgba(0, 4, 20, 0.35)";
      ctx.beginPath();
      ctx.ellipse(r * 0.12, r * 0.92, r * 0.8, r * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();

      // پوست با غبار (bloom)
      const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.05, 0, 0, r);
      g.addColorStop(0, "rgba(120, 220, 255, 0.9)");
      g.addColorStop(0.35, b.skin);
      g.addColorStop(1, "#031247");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(120, 220, 255, 0.16)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // تاج پنج‌پر
      ctx.save();
      ctx.translate(r * 0.18, -r * 0.22);
      ctx.rotate(b.rot);
      ctx.fillStyle = "#04103d";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
      for (let k = 0; k < 5; k++) {
        ctx.rotate((Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-r * 0.08, -r * 0.24);
        ctx.lineTo(0, -r * 0.31);
        ctx.lineTo(r * 0.08, -r * 0.24);
        ctx.closePath();
        ctx.fillStyle = "#071c66";
        ctx.fill();
        ctx.strokeStyle = "rgba(130, 200, 255, 0.45)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // برق کوچک
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      ctx.beginPath();
      ctx.ellipse(-r * 0.42, -r * 0.45, r * 0.16, r * 0.09, -0.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    const easeOut = x => 1 - Math.pow(1 - x, 3);

    function step() {
      t += 0.016;
      for (const p of berries) {
        // حرکت آرام و زنده
        p.vx += Math.cos(t * 0.6 + p.phase) * 0.01;
        p.vy += Math.sin(t * 0.8 + p.phase) * 0.012;
        // کشش ملایم به مرکز تا خوشه بماند
        p.vx += (W / 2 - p.x) * 0.00012;
        p.vy += (H / 2 - p.y) * 0.00012;

        // دفع موس
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        const R = 150;
        if (d < R && d > 0) {
          const f = (R - d) / R;
          p.vx += (dx / d) * f * 1.4;
          p.vy += (dy / d) * f * 1.4;
          p.spin += f * 0.01 * (dx > 0 ? 1 : -1);
        }

        // برخورد بلوبری‌ها با هم
        for (const q of berries) {
          if (q === p) continue;
          const ex = p.x - q.x, ey = p.y - q.y, ed = Math.hypot(ex, ey), min = p.r + q.r + 4;
          if (ed < min && ed > 0) {
            const push = (min - ed) * 0.03;
            p.vx += (ex / ed) * push;
            p.vy += (ey / ed) * push;
          }
        }

        p.vx *= 0.9; p.vy *= 0.9; p.spin *= 0.94;
        p.x += p.vx; p.y += p.vy; p.rot += p.spin;
        p.x = Math.max(p.r, Math.min(W - p.r, p.x));
        p.y = Math.max(p.r, Math.min(H - p.r, p.y));
        if (p.born < 1) p.born = Math.min(1, p.born + 0.05);
      }
    }

    function render() {
      ctx.clearRect(0, 0, W, H);
      // بلوبری‌های کوچک‌تر عقب‌تر کشیده می‌شوند
      [...berries].sort((a, b) => a.r - b.r).forEach(drawBerry);
    }

    function loop() {
      if (!running) return;
      step();
      render();
      requestAnimationFrame(loop);
    }

    function startLoop() {
      if (running) return;
      running = true;
      requestAnimationFrame(loop);
    }

    const local = e => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    canvas.addEventListener("pointermove", e => {
      const p = local(e);
      mouse.x = p.x; mouse.y = p.y;
      stage.classList.add("touched");
    });
    canvas.addEventListener("pointerleave", () => { mouse.x = -9999; mouse.y = -9999; });
    canvas.addEventListener("pointerdown", e => {
      const p = local(e);
      if (berries.length >= MAX_BERRIES) berries.shift();
      berries.push(makeBerry(p.x, p.y, (22 + Math.random() * 28) * Math.min(1, W / 600)));
      commits++;
      stage.classList.add("touched");
      if (countEl) countEl.innerHTML = `git commit <b>×${commits}</b>`;
      if (counterBox) {
        counterBox.classList.remove("pop");
        void counterBox.offsetWidth;
        counterBox.classList.add("pop");
      }
      if (reduceMotion) { step(); render(); }
    });

    // فقط وقتی دیده می‌شود انیمیشن اجرا شود (برای سرعت و باتری)
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !reduceMotion) startLoop(); else running = false;
      }).observe(stage);
    } else if (!reduceMotion) startLoop();

    let seededW = 0;
    new ResizeObserver(() => {
      resize();
      // اگر عرض صحنه خیلی تغییر کرد (مثلاً چرخش گوشی)، خوشه از نو چیده شود
      if (!berries.length || Math.abs(W - seededW) / (seededW || 1) > 0.3) { seed(); seededW = W; }
      render();
    }).observe(stage);
    resize();
    seed();
    seededW = W;
    render();
  }
})();

/* ==========================================================================
   6. Loader & Spotlight
   ========================================================================== */
(() => {
  "use strict";
  const html = document.documentElement;
  const loader = document.getElementById("loader");
  const bar = loader?.querySelector(".loader-bar span");
  const pct = document.getElementById("loaderPct");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (loader) {
    html.classList.add("loading");
    const minTime = reduce ? 200 : 2600;
    const t0 = performance.now();
    let p = 0;
    const tick = setInterval(() => {
      p = Math.min(p + (window.__loaded ? 9 : 2.2), 99);
      if (bar) bar.style.width = p + "%";
      if (pct) pct.textContent = Math.round(p);
    }, 60);
    const finish = () => {
      if (performance.now() - t0 < minTime) return setTimeout(finish, 120);
      clearInterval(tick);
      if (bar) bar.style.width = "100%";
      if (pct) pct.textContent = "100";
      setTimeout(() => { loader.classList.add("done"); html.classList.remove("loading"); }, 250);
    };
    if (document.readyState === "complete") { window.__loaded = true; finish(); }
    else window.addEventListener("load", () => { window.__loaded = true; finish(); });
    setTimeout(() => { window.__loaded = true; }, 3500);
    setTimeout(() => { clearInterval(tick); loader.classList.add("done"); html.classList.remove("loading"); }, 7000);
  }

  // درخشش موس روی کارت‌ها
  if (!matchMedia("(hover: hover)").matches) return;
  const cards = document.querySelectorAll(".service-card, .process-card, .about-card, .skills-panel, .contact-card, .project-card");
  cards.forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
})();

/* ==========================================================================
   7. Resume intro: تایپ نقش، کارت سه‌بعدی
   ========================================================================== */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const card = document.querySelector(".rs-tilt");
  if (card && !reduce && matchMedia("(hover: hover)").matches) {
    const wrap = card.parentElement;
    wrap.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - y) * 16).toFixed(2) + "deg");
      card.style.setProperty("--sx", (x * 100) + "%");
      card.style.setProperty("--sy", (y * 100) + "%");
    });
    wrap.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }
})();

/* ==========================================================================
   8. Resume: پس‌زمینه‌ی بلوبری، مدارک و لایت‌باکس
   ========================================================================== */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- پس‌زمینه‌ی زنده: بلوبری‌های نرم که آروم شناورن و با موس جابه‌جا می‌شن ---- */
  const cv = document.getElementById("resumeBg");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    const COLORS = ["#1450e6", "#18c8ff", "#5b8cff", "#0f3cc0"];
    let W = 0, H = 0, dpr = 1, items = [], mx = 0.5, my = 0.5, sx = 0.5, sy = 0.5, running = true;
    const rnd = (a, b) => a + Math.random() * (b - a);

    function make(i) {
      const r = rnd(18, 60) * (W < 600 ? 0.7 : 1);
      return { x: rnd(0, W), y: rnd(0, H), r, depth: rnd(0.3, 1), vx: rnd(-.12, .12), vy: rnd(-.18, -.05),
        c: COLORS[i % COLORS.length], rot: rnd(0, 6.28), spin: rnd(-.004, .004), ph: rnd(0, 6.28) };
    }
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(26, (W * H) / 60000));
      items = Array.from({ length: count }, (_, i) => make(i));
    }
    function drawBerry(b, t) {
      const px = (sx - .5) * 40 * b.depth, py = (sy - .5) * 40 * b.depth;
      const x = b.x + px + Math.sin(t + b.ph) * 10, y = b.y + py;
      const r = b.r;
      ctx.save();
      ctx.globalAlpha = 0.16 + b.depth * 0.22;
      ctx.translate(x, y);
      const g = ctx.createRadialGradient(-r * .35, -r * .4, r * .05, 0, 0, r);
      g.addColorStop(0, "rgba(200,235,255,.9)");
      g.addColorStop(.4, b.c);
      g.addColorStop(1, "#02071e");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(b.rot);
      ctx.fillStyle = "#04103d";
      for (let k = 0; k < 5; k++) {
        ctx.rotate(Math.PI * 2 / 5);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-r * .08, -r * .22); ctx.lineTo(0, -r * .28); ctx.lineTo(r * .08, -r * .22); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    function frame(t) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      sx += (mx - sx) * .04; sy += (my - sy) * .04;
      for (const b of items) {
        b.x += b.vx * b.depth * 1.5; b.y += b.vy * b.depth * 1.5; b.rot += b.spin;
        if (b.y + b.r < -40) { b.y = H + b.r + 30; b.x = rnd(0, W); }
        if (b.x < -80) b.x = W + 60;
        if (b.x > W + 80) b.x = -60;
      }
      [...items].sort((a, b) => a.depth - b.depth).forEach(b => drawBerry(b, t / 1000));
      requestAnimationFrame(frame);
    }
    addEventListener("pointermove", e => { mx = e.clientX / W; my = e.clientY / H; }, { passive: true });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
    document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(frame); });
    resize();
    if (!reduce) requestAnimationFrame(frame); else { running = false; items.forEach(b => drawBerry(b, 0)); }
  }

  /* ---- مدارک: موبایل: یک‌بار لمس = فلیپ، دوباره = بزرگنمایی ---- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbClose = document.getElementById("lbClose");
  const openLB = src => { if (!lb) return; lbImg.src = src; lb.classList.add("open"); };
  const closeLB = () => lb && lb.classList.remove("open");
  lbClose?.addEventListener("click", closeLB);
  lb?.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLB(); });

  const isTouch = matchMedia("(hover: none)").matches;
  document.querySelectorAll(".cert-card").forEach(card => {
    const src = card.dataset.src;
    card.addEventListener("click", () => {
      if (isTouch) {
        if (!card.classList.contains("flipped")) {
          document.querySelectorAll(".cert-card.flipped").forEach(c => c !== card && c.classList.remove("flipped"));
          card.classList.add("flipped");
          return;
        }
      }
      openLB(src);
    });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(src); }
    });
  });
})();

/* ==========================================================================
   9. Resume: گواهی‌ها — هاور با تأخیر کوتاه (بدون لرزش)
   ========================================================================== */
(() => {
  "use strict";
  // اگر موس از روی کارت رد شد، فلیپ نکنه؛ فقط وقتی واقعاً روی کارت می‌مونه
  if (!matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll(".cert-wrap").forEach(w => {
    const card = w.querySelector(".cert-card");
    let t = null;
    w.addEventListener("pointerenter", () => { clearTimeout(t); t = setTimeout(() => card.classList.add("hovered"), 120); });
    w.addEventListener("pointerleave", () => { clearTimeout(t); card.classList.remove("hovered"); });
  });
})();

/* ==========================================================================
   10. Process track & speed gauge
   ========================================================================== */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const grid = document.getElementById("procGrid");
  const gauge = document.getElementById("speedGauge");
  if (grid) {
    grid.querySelectorAll(".process-card").forEach((card, i) => {
      const node = document.createElement("span");
      node.className = "proc-node";
      node.textContent = "0" + (i + 1);
      card.prepend(node);
      card.style.transitionDelay = (i * 0.25) + "s";
    });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      grid.classList.add("lit");
      grid.querySelectorAll(".process-card").forEach((c, i) => setTimeout(() => c.classList.add("lit-node"), reduce ? 0 : 300 + i * 420));
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe(grid);
  }
  if (gauge) {
    const fill = document.getElementById("sgFill");
    const needle = document.getElementById("sgNeedle");
    const num = document.getElementById("sgNum");
    const btn = document.getElementById("sgBtn");
    const C = 251.3;
    let current = 0, anim = null;
    const setScore = v => {
      const f = Math.max(0, Math.min(1, v / 100));
      fill.style.strokeDashoffset = (C * (1 - f)).toFixed(1);
      needle.style.transform = `rotate(${(-90 + f * 180).toFixed(1)}deg)`;
      num.textContent = Math.round(v);
    };
    const animateTo = (target, dur) => {
      cancelAnimationFrame(anim);
      const from = current, t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        current = from + (target - from) * e;
        setScore(current);
        if (k < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    setScore(0);
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { animateTo(92, reduce ? 10 : 1600); seen.disconnect(); }
    }, { threshold: 0.4 });
    seen.observe(gauge);
    btn?.addEventListener("click", () => {
      animateTo(100, reduce ? 10 : 700);
      gauge.classList.remove("boost"); void gauge.offsetWidth; gauge.classList.add("boost");
      if (!reduce) for (let i = 0; i < 12; i++) {
        const s = document.createElement("span");
        s.className = "spark";
        const a = (i / 12) * Math.PI * 2, d = 90 + Math.random() * 40;
        s.style.setProperty("--dx", Math.cos(a) * d + "px");
        s.style.setProperty("--dy", Math.sin(a) * d + "px");
        gauge.appendChild(s);
        setTimeout(() => s.remove(), 1000);
      }
    });
  }
})();

/* ==========================================================================
   9. Tech Lab: مدار تکنولوژی‌ها + ترمینال تایپی
   ========================================================================== */
(() => {
  "use strict";
  const lab = document.getElementById("techLab");
  if (!lab) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TECH = {
    html: { name: "HTML5", glyph: "</>", layer: "front", lvl: 96, cmd: "stack inspect html",
      code: '<section id="hero" aria-label="Blueberry">',
      desc: { fa: "استخوان‌بندی معنایی هر صفحه؛ تمیز، دسترس‌پذیر و دوست موتورهای جستجو.", en: "The semantic skeleton of every page: clean, accessible, search-friendly.", ar: "الهيكل الدلالي لكل صفحة: نظيف، سهل الوصول، وصديق لمحركات البحث." } },
    css: { name: "CSS3", glyph: "{ }", layer: "front", lvl: 96, cmd: "stack inspect css",
      code: ".berry { filter: drop-shadow(0 0 24px #18c8ff); }",
      desc: { fa: "از گرید و انیمیشن تا جزئیات پیکسلی؛ جایی که طراحی جون می‌گیره.", en: "Grids, motion and pixel-level detail: where the design comes alive.", ar: "من الشبكات والحركة إلى أدق التفاصيل: هنا يحيا التصميم." } },
    js: { name: "JavaScript", glyph: "JS", layer: "front", lvl: 90, cmd: "stack inspect javascript",
      code: 'orbit.on("select", tech => terminal.type(tech));',
      desc: { fa: "تعامل، انیمیشن و منطق سمت کاربر؛ دقیقاً مثل همین مدار.", en: "Interaction, animation and client logic. Like this very orbit.", ar: "التفاعل والحركة ومنطق الواجهة؛ مثل هذا المدار تماماً." } },
    responsive: { name: "Responsive", glyph: "\u25A6", layer: "front", lvl: null, cmd: "stack inspect responsive",
      code: "@media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }",
      desc: { fa: "از موبایل تا مانیتور عریض، بدون حتی یک پیکسل بیرون‌زده.", en: "From phone to ultrawide, not a pixel out of place.", ar: "من الجوال إلى الشاشة العريضة، دون بكسل واحد خارج مكانه." } },
    uiux: { name: "UI / UX", glyph: "UX", layer: "front", lvl: 85, cmd: "stack inspect ui-ux",
      code: 'user.journey = ["see", "feel", "trust", "click"];',
      desc: { fa: "قبل از کد، تجربه؛ مسیری ساده و لذت‌بخش برای کاربر.", en: "Experience before code: a simple, delightful user path.", ar: "التجربة قبل الكود: مسار مستخدم بسيط وممتع." } },
    csharp: { name: "C#", glyph: "C#", layer: "back", lvl: 95, cmd: "stack inspect csharp",
      code: "public record Berry(string Name, int Sweetness);",
      desc: { fa: "ستون اصلی؛ کد تایپ‌امن و قابل نگهداری برای منطق جدی.", en: "The core: type-safe, maintainable code for serious logic.", ar: "العمود الأساسي: كود آمن الأنواع وسهل الصيانة." } },
    aspnet: { name: "ASP.NET Core", glyph: ".NET", layer: "back", lvl: 92, cmd: "stack inspect aspnet-core",
      code: 'app.MapGet("/api/projects", (IRepo r) => r.All());',
      desc: { fa: "API و بک‌اند سریع، امن و آماده‌ی رشد.", en: "Fast, secure back ends and APIs, ready to scale.", ar: "واجهات API وخوادم سريعة وآمنة وجاهزة للنمو." } },
    sql: { name: "SQL Server", glyph: "SQL", layer: "data", lvl: 88, cmd: "stack inspect sql-server",
      code: "SELECT Name FROM Projects WHERE Status = 'Live';",
      desc: { fa: "داده‌ها مرتب، کوئری‌ها سریع، گزارش‌ها دقیق.", en: "Tidy data, fast queries, precise reports.", ar: "بيانات منظمة، استعلامات سريعة، تقارير دقيقة." } },
    git: { name: "Git", glyph: "git", layer: "data", lvl: null, cmd: "stack inspect git",
      code: 'git commit -m "feat: fresh berries"',
      desc: { fa: "هر تغییر ثبت می‌شه؛ هیچ خطی گم نمی‌شه.", en: "Every change tracked. No line gets lost.", ar: "كل تغيير مُسجَّل، ولا يضيع أي سطر." } }
  };
  const LAYER = {
    front: { fa: "فرانت‌اند", en: "Front end", ar: "الواجهة" },
    back: { fa: "بک‌اند", en: "Back end", ar: "الخادم" },
    data: { fa: "دیتا و ابزار", en: "Data & tools", ar: "البيانات والأدوات" }
  };

  const $ = id => document.getElementById(id);
  const nodes = [...lab.querySelectorAll(".tl-node")];
  const tabs = [...lab.querySelectorAll(".tl-tab")];
  const core = $("tlCore"), readout = lab.querySelector(".tl-readout");
  const order = nodes.map(n => n.dataset.tech);
  let current = "csharp", layer = "all", typer = 0, auto = 0, touched = false, visible = false;
  const lang = () => (["fa", "en", "ar"].includes(document.documentElement.lang) ? document.documentElement.lang : "fa");

  nodes.forEach(n => n.setAttribute("aria-label", TECH[n.dataset.tech].name));

  function fillText(t) {
    const L = lang();
    $("tlName").textContent = t.name;
    $("tlLayer").textContent = LAYER[t.layer][L];
    $("tlDesc").textContent = t.desc[L];
    $("tlMeter").classList.toggle("hidden", t.lvl == null);
    if (t.lvl != null) { $("tlPct").textContent = t.lvl + "%"; $("tlBar").style.width = t.lvl + "%"; }
  }

  function typeTerminal(t) {
    clearInterval(typer);
    const cmd = $("tlCmd"), code = $("tlCode");
    code.classList.remove("show");
    if (reduce) { cmd.textContent = t.cmd; code.textContent = t.code; code.classList.add("show"); return; }
    let i = 0; cmd.textContent = "";
    typer = setInterval(() => {
      cmd.textContent = t.cmd.slice(0, ++i);
      if (i >= t.cmd.length) {
        clearInterval(typer);
        setTimeout(() => { code.textContent = t.code; code.classList.add("show"); }, 140);
      }
    }, 28);
  }

  function select(key, fromUser) {
    const t = TECH[key]; if (!t) return;
    current = key;
    if (fromUser) { touched = true; stopAuto(); }
    nodes.forEach(n => {
      const on = n.dataset.tech === key;
      n.classList.toggle("active", on);
      n.setAttribute("aria-pressed", on);
    });
    $("tlCoreGlyph").textContent = t.glyph;
    $("tlCoreName").textContent = t.name;
    core.classList.remove("pulse"); void core.offsetWidth; core.classList.add("pulse");
    $("tlBar").style.width = "0%";
    fillText(t);
    readout.classList.remove("swap"); void readout.offsetWidth; readout.classList.add("swap");
    typeTerminal(t);
  }

  function setLayer(l) {
    layer = l;
    tabs.forEach(b => { const on = b.dataset.layer === l; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
    nodes.forEach(n => n.classList.toggle("dim", l !== "all" && TECH[n.dataset.tech].layer !== l));
    if (l !== "all" && TECH[current].layer !== l) select(order.find(k => TECH[k].layer === l));
  }

  function pool() { return order.filter(k => layer === "all" || TECH[k].layer === layer); }
  function startAuto() {
    if (reduce || touched || auto) return;
    auto = setInterval(() => {
      if (!visible || lab.matches(":hover")) return;
      const p = pool(); select(p[(p.indexOf(current) + 1) % p.length]);
    }, 4200);
  }
  function stopAuto() { clearInterval(auto); auto = 0; }

  nodes.forEach(n => {
    n.addEventListener("click", () => select(n.dataset.tech, true));
    n.addEventListener("focus", () => { if (n.matches(":focus-visible")) select(n.dataset.tech, true); });
  });
  tabs.forEach(b => b.addEventListener("click", () => { touched = true; stopAuto(); setLayer(b.dataset.layer); }));

  if (matchMedia("(hover: hover)").matches) {
    lab.addEventListener("pointermove", e => {
      const r = lab.getBoundingClientRect();
      lab.style.setProperty("--mx", (e.clientX - r.left) + "px");
      lab.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  document.addEventListener("languagechange", () => fillText(TECH[current]));

  if ("IntersectionObserver" in window) {
    let first = true;
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && first) { first = false; select(current); }
      if (visible) startAuto();
    }, { threshold: 0.3 }).observe(lab);
  } else { visible = true; select(current); startAuto(); }
  setLayer("all");
  select(current);
})();

/* ==========================================================================
   10. نمونه‌کارها: کارت‌های سه‌بعدی، درخشش و دکمه‌ی شناور «ببین»
   ========================================================================== */
(() => {
  "use strict";
  const cards = document.querySelectorAll(".pf-card");
  if (!cards.length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hover = matchMedia("(hover: hover)").matches;

  cards.forEach(card => {
    const img = card.querySelector(".pf-frame img");
    if (img) {
      const check = () => card.classList.toggle("pf-missing", img.complete && img.naturalWidth === 0);
      img.addEventListener("load", () => card.classList.add("pf-loaded"));
      img.addEventListener("error", check);
      if (img.complete) { img.naturalWidth ? card.classList.add("pf-loaded") : check(); }
    }
    if (!hover || reduce) return;
    const inner = card.querySelector(".pf-inner");
    const frame = card.querySelector(".pf-frame");
    let raf = 0;
    card.addEventListener("pointermove", e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = inner.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        inner.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg");
        inner.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg");
        inner.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        inner.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
        const f = frame.getBoundingClientRect();
        frame.style.setProperty("--ox", (e.clientX - f.left) + "px");
        frame.style.setProperty("--oy", (e.clientY - f.top) + "px");
      });
    });
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf);
      inner.style.setProperty("--rx", "0deg");
      inner.style.setProperty("--ry", "0deg");
    });
  });
})();

/* ==========================================================================
   11. بخش تماس: سازنده‌ی پیام، کپی و شبکه‌های اجتماعی
   ========================================================================== */
(() => {
  "use strict";
  const lab = document.getElementById("contactLab");
  if (!lab) return;

  /* ✏️ اطلاعات تماس رو فقط همین‌جا عوض کن؛ همه‌ی لینک‌ها و متن‌ها خودکار آپدیت می‌شن */
  const CONTACT = {
    email: "Alirezaghahremani086@gmail.com",
    phone: "+989150128471",          // برای لینک تماس (بدون فاصله)
    phoneText: "0915 012 8471",      // چیزی که روی سایت نمایش داده می‌شه
    instagram: "BlueberryCode_ir",     // بدون @
      telegram: "BlueberryCode_ir",       // بدون @
      rubika: "BlueberryCode_ir"            // بدون @
  };

  const LINKS = {
    instagram: ["https://instagram.com/" + CONTACT.instagram, "@" + CONTACT.instagram],
    telegram: ["https://t.me/" + CONTACT.telegram, "@" + CONTACT.telegram],
    rubika: ["https://rubika.ir/" + CONTACT.rubika, "@" + CONTACT.rubika],
    phone: ["tel:" + CONTACT.phone, CONTACT.phoneText],
    email: ["mailto:" + CONTACT.email, CONTACT.email]
  };
  lab.querySelectorAll("[data-contact]").forEach(a => {
    const k = a.dataset.contact; a.href = LINKS[k][0];
    if (k === "phone" || k === "email") a.removeAttribute("target");
  });
  lab.querySelectorAll("[data-handle]").forEach(el => { el.textContent = LINKS[el.dataset.handle][1]; });
  // لینک‌های تماس فوتر/بقیه‌ی صفحه هم یکدست بشن
  document.querySelectorAll('a[href^="mailto:Alirezaghahremani086@gmail.com"]').forEach(a => a.href = LINKS.email[0]);

  const L = {
    fa: { ph: "یه خط درباره‌ی ایده‌ت بنویس… (اختیاری)", hi: "سلام علیرضا 👋", want: "می‌خوام با هم یه {t} بسازیم.", idea: "ایده‌ام:", subject: "پروژه‌ی جدید از سایت Blueberry Code", generic: "یه پروژه", copied: "پیام کپی شد! حالا تو تلگرام یا روبیکا بفرستش 🫐", copiedVal: "کپی شد ✓", and: " و " },
    en: { ph: "Write a line about your idea… (optional)", hi: "Hi Alireza 👋", want: "I'd like to build a {t} together.", idea: "My idea:", subject: "New project via Blueberry Code", generic: "project", copied: "Message copied! Paste it in Telegram or Rubika 🫐", copiedVal: "Copied ✓", and: " and " },
    ar: { ph: "اكتب سطراً عن فكرتك… (اختياري)", hi: "مرحباً علي رضا 👋", want: "أريد أن نبني معاً {t}.", idea: "فكرتي:", subject: "مشروع جديد عبر Blueberry Code", generic: "مشروعاً", copied: "تم نسخ الرسالة! الصقها في تيليجرام أو روبيكا 🫐", copiedVal: "تم النسخ ✓", and: " و" }
  };
  const lang = () => (L[document.documentElement.lang] ? document.documentElement.lang : "fa");
  const note = document.getElementById("cxNote");
  const mail = document.getElementById("cxMail");
  const toast = document.getElementById("cxToast");
  const chips = [...lab.querySelectorAll(".cx-chip")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function message() {
    const d = L[lang()];
    const picked = chips.filter(c => c.classList.contains("on")).map(c => c.querySelector("[data-i18n]").textContent.trim());
    const t = picked.length ? picked.join(d.and) : d.generic;
    let msg = d.hi + "\n" + d.want.replace("{t}", t);
    if (note.value.trim()) msg += "\n" + d.idea + " " + note.value.trim();
    return msg;
  }
  function refresh() {
    note.placeholder = L[lang()].ph;
    mail.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(L[lang()].subject) + "&body=" + encodeURIComponent(message());
  }

  let tt = 0;
  function showToast(text) {
    toast.textContent = text; toast.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
      ta.remove(); return ok;
    }
  }
  function burst(el) {
    if (reduce) return;
    const r = el.getBoundingClientRect(), base = lab.getBoundingClientRect();
    for (let i = 0; i < 9; i++) {
      const b = document.createElement("span");
      b.className = "cx-pop";
      const a = (i / 9) * Math.PI * 2 + Math.random() * .4, d = 40 + Math.random() * 30;
      b.style.left = (r.left - base.left + r.width / 2) + "px";
      b.style.top = (r.top - base.top + r.height / 2) + "px";
      b.style.setProperty("--dx", Math.cos(a) * d + "px");
      b.style.setProperty("--dy", Math.sin(a) * d + "px");
      lab.appendChild(b); setTimeout(() => b.remove(), 800);
    }
  }

  chips.forEach(c => {
    c.setAttribute("aria-pressed", "false");
    c.addEventListener("click", () => {
      const on = c.classList.toggle("on");
      c.setAttribute("aria-pressed", on);
      if (on) burst(c);
      refresh();
    });
  });
  note.addEventListener("input", refresh);
  document.getElementById("cxCopyMsg").addEventListener("click", async e => {
    const btn = e.currentTarget;
    if (await copy(message())) { showToast(L[lang()].copied); burst(btn); }
  });
  lab.querySelectorAll(".cx-copy").forEach(btn => btn.addEventListener("click", async e => {
    e.preventDefault(); e.stopPropagation();
    const k = btn.dataset.copy;
    if (await copy(k === "phone" ? CONTACT.phoneText : CONTACT.email)) {
      showToast(L[lang()].copiedVal + "  " + LINKS[k][1]);
      btn.classList.add("done"); setTimeout(() => btn.classList.remove("done"), 1400);
      burst(btn);
    }
  }));

  // کاشی‌های مغناطیسی
  if (matchMedia("(hover: hover)").matches && !reduce) {
    lab.querySelectorAll(".cx-tile").forEach(t => {
      t.addEventListener("pointermove", e => {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        t.style.setProperty("--tx", (x * 8).toFixed(1) + "px");
        t.style.setProperty("--ty", (y * 8).toFixed(1) + "px");
        t.style.setProperty("--lx", ((x + .5) * 100) + "%");
        t.style.setProperty("--ly", ((y + .5) * 100) + "%");
      });
      t.addEventListener("pointerleave", () => { t.style.setProperty("--tx", "0px"); t.style.setProperty("--ty", "0px"); });
    });
  }

  document.addEventListener("languagechange", refresh);
  refresh();
})();

/* ==========================================================================
   12. درباره من: تب‌های داستان + ماشین ایده‌سازی
   ========================================================================== */
(() => {
  "use strict";
  const lab = document.getElementById("aboutLab");
  if (!lab) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORY = {
    fa: [
      { e: "👋", h: "سلام، علیرضام!", p: "برنامه‌نویس فول‌استک و بنیان‌گذار تیم Blueberry Code. عاشق ساختن سایت‌هایی‌ام که هم قشنگن، هم سریع، هم واقعاً کار می‌کنن.", c: ["فول‌استک", "بنیان‌گذار", "طراح وب"] },
      { e: "🛠️", h: "از رابط کاربری تا دیتابیس", p: "سایت شرکتی، فروشگاه، پنل مدیریت و نرم‌افزار اختصاصی. کل مسیر رو خودم طراحی و پیاده می‌کنم.", c: ["UI / UX", "ASP.NET Core", "SQL Server"] },
      { e: "🧭", h: "ساده، شفاف، دقیق", p: "اول هدفت رو می‌فهمم، بعد طراحی، بعد کد تمیز. هر مرحله رو می‌بینی و هیچ چیزی مبهم نمی‌مونه.", c: ["کد تمیز", "تحویل به‌موقع", "پشتیبانی"] },
      { e: "🚀", h: "یادگیری بی‌پایان", p: "هر پروژه یه چیز تازه یادم می‌ده. هدفم اینه که هر محصول از قبلی یه قدم بهتر باشه.", c: ["یادگیری مداوم", "خلاقیت", "جزئیات"] }
    ],
    en: [
      { e: "👋", h: "Hi, I'm Alireza!", p: "Full-stack developer and founder of the Blueberry Code team. I love building sites that look great, load fast and actually work.", c: ["Full-stack", "Founder", "Web designer"] },
      { e: "🛠️", h: "From interface to database", p: "Company sites, online stores, admin panels and custom software. I design and build the whole path myself.", c: ["UI / UX", "ASP.NET Core", "SQL Server"] },
      { e: "🧭", h: "Simple, clear, precise", p: "First I understand your goal, then design, then clean code. You see every step; nothing stays vague.", c: ["Clean code", "On time", "Support"] },
      { e: "🚀", h: "Never stop learning", p: "Every project teaches me something new. My goal: each product one step better than the last.", c: ["Constant learning", "Creativity", "Details"] }
    ],
    ar: [
      { e: "👋", h: "مرحباً، أنا علي رضا!", p: "مطوّر Full-Stack ومؤسس فريق Blueberry Code. أحب بناء مواقع جميلة وسريعة وتعمل فعلاً.", c: ["Full-Stack", "مؤسس", "مصمم ويب"] },
      { e: "🛠️", h: "من الواجهة إلى قاعدة البيانات", p: "مواقع شركات ومتاجر ولوحات إدارة وبرامج خاصة. أصمم وأبني المسار كله بنفسي.", c: ["UI / UX", "ASP.NET Core", "SQL Server"] },
      { e: "🧭", h: "بسيط، واضح، دقيق", p: "أفهم هدفك أولاً، ثم التصميم، ثم الكود النظيف. ترى كل خطوة ولا يبقى شيء غامضاً.", c: ["كود نظيف", "تسليم في الموعد", "دعم"] },
      { e: "🚀", h: "تعلّم بلا توقف", p: "كل مشروع يعلّمني شيئاً جديداً. هدفي أن يكون كل منتج أفضل بخطوة من سابقه.", c: ["تعلّم مستمر", "إبداع", "تفاصيل"] }
    ]
  };
  const IDEAS = {
    fa: ["کافه‌ای که منوی امروزش رو بر اساس هوای شهر پیشنهاد بده ☕", "فروشگاهی که لباس رو روی آواتار سه‌بعدی خودت نشون بده 👕", "داشبوردی که فروش امروز رو مثل پیش‌بینی هوا نشون بده 🌤️", "سایت رزرو آرایشگاه با نوبت‌دهی یک‌کلیکی ✂️", "پنل تعمیرگاه که وضعیت گوشی رو با پیامک به مشتری خبر بده 📱", "سایت رستوران با سفارش گروهی از روی میز 🍕", "اپ باشگاه که برنامه‌ی تمرین رو با پیشرفتت تنظیم کنه 🏋️", "فروشگاه زعفرانی که مسیر رسیدن محصول از مزرعه رو نشون بده 🌸", "سایت آموزشی با کوییزهای بازی‌گونه و جایزه 🎯", "لندینگی که با اسکرول، داستان برندت رو تعریف کنه 📜"],
    en: ["A café that suggests today's menu based on the city's weather ☕", "A store that shows clothes on your own 3D avatar 👕", "A dashboard that shows today's sales like a weather forecast 🌤️", "A salon site with one-click booking ✂️", "A repair panel that texts customers their phone's status 📱", "A restaurant site with group ordering from the table 🍕", "A gym app that adapts workouts to your progress 🏋️", "A saffron store that tracks the product from farm to door 🌸", "A learning site with game-like quizzes and rewards 🎯", "A landing page that tells your brand story as you scroll 📜"],
    ar: ["مقهى يقترح قائمة اليوم حسب طقس المدينة ☕", "متجر يعرض الملابس على صورتك الرمزية ثلاثية الأبعاد 👕", "لوحة تعرض مبيعات اليوم كنشرة الطقس 🌤️", "موقع صالون بحجز بنقرة واحدة ✂️", "لوحة صيانة تُعلم العميل بحالة جواله برسالة 📱", "موقع مطعم بطلب جماعي من الطاولة 🍕", "تطبيق نادٍ يضبط التمارين حسب تقدّمك 🏋️", "متجر زعفران يتتبع المنتج من المزرعة إلى الباب 🌸", "موقع تعليمي باختبارات تشبه الألعاب وجوائز 🎯", "صفحة هبوط تروي قصة علامتك مع التمرير 📜"]
  };
  const lang = () => (STORY[document.documentElement.lang] ? document.documentElement.lang : "fa");
  const tabs = [...lab.querySelectorAll(".ab-tab")];
  const panel = lab.querySelector(".ab-panel");
  const $ = id => document.getElementById(id);
  let cur = 0, timer = 0, touched = false, count = 0, lastIdea = -1, typer = 0;

  function show(i, user) {
    cur = i;
    const d = STORY[lang()][i];
    tabs.forEach((t, k) => { t.classList.toggle("active", k === i); t.setAttribute("aria-selected", k === i); });
    $("abEmoji").textContent = d.e; $("abHead").textContent = d.h; $("abText").textContent = d.p;
    $("abChips").innerHTML = d.c.map(c => "<span>" + c + "</span>").join("");
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    if (user) { touched = true; clearInterval(timer); panel.classList.add("manual"); }
  }
  tabs.forEach((t, i) => t.addEventListener("click", () => show(i, true)));
  // دکمه‌های جهت‌دار کیبورد بین تب‌ها
  lab.querySelector(".ab-tabs").addEventListener("keydown", e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const rtl = document.documentElement.dir === "rtl";
    const next = rtl ? e.key === "ArrowLeft" : e.key === "ArrowRight";
    const n = (cur + (next ? 1 : -1) + tabs.length) % tabs.length;
    show(n, true); tabs[n].focus();
  });
  // تا وقتی کاربر خودش کلیک نکرده، داستان خودکار ورق می‌خوره
  function auto() {
    if (reduce || touched) return;
    clearInterval(timer);
    timer = setInterval(() => { if (!lab.matches(":hover")) show((cur + 1) % tabs.length); }, 6000);
  }

  $("abBulb").addEventListener("click", () => {
    const list = IDEAS[lang()];
    let i; do { i = Math.floor(Math.random() * list.length); } while (i === lastIdea && list.length > 1);
    lastIdea = i; count++;
    $("abCount").textContent = count;
    const bulb = $("abBulb");
    bulb.classList.remove("zap"); void bulb.offsetWidth; bulb.classList.add("zap");
    lab.classList.add("lit");
    const out = $("abIdea"), text = list[i];
    clearInterval(typer);
    if (reduce) { out.textContent = text; return; }
    const chars = [...text]; let k = 0; out.textContent = "";
    typer = setInterval(() => { out.textContent = chars.slice(0, ++k).join(""); if (k >= chars.length) clearInterval(typer); }, 22);
  });

  document.addEventListener("languagechange", () => { show(cur); if (lastIdea >= 0) $("abIdea").textContent = IDEAS[lang()][lastIdea]; });
  show(0); auto();
})();

/* ==========================================================================
   13. بازی شکار باگ: کاربر باگ می‌گیره، ما مقایسه می‌کنیم 😎
   ========================================================================== */
(() => {
  "use strict";
  const game = document.getElementById("bugHunt");
  if (!game) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);
  const code = $("bhCode"), lines = [...code.querySelectorAll(".bh-line")];
  const DURATION = 15000, BEST_KEY = "blueberry-bug-best";
  const BUGS = ["🐛", "🐞", "🪲", "🦟"];
  const TXT = {
    fa: { ranks: ["🐣 کارآموز باگ‌گیر", "🧑‍💻 جونیور تیزبین", "⚡ سنیور فرزِ کد", "🫐 استاد بلوبری!"],
          vs: (n, avg, x) => `تو هر باگ رو حدوداً در <b>${avg} ثانیه</b> گرفتی. تست‌های خودکار Blueberry Code همین ${n} باگ رو در <b>۰.۰۳ ثانیه</b> پیدا می‌کنن؛ یعنی <b>${x} برابر سریع‌تر</b> 🚀`,
          zero: "هیچ باگی نگرفتی 😅 نگران نباش، تست‌های خودکار Blueberry Code همه‌شون رو در <b>۰.۰۳ ثانیه</b> پیدا می‌کنن.",
          record: "🏆 رکورد جدید!", ready: "● ready", run: "● debugging…", done: "● build passed ✓" },
    en: { ranks: ["🐣 Bug-hunting intern", "🧑‍💻 Sharp-eyed junior", "⚡ Lightning senior", "🫐 Blueberry master!"],
          vs: (n, avg, x) => `You caught each bug in about <b>${avg}s</b>. Blueberry Code's automated tests find these ${n} bugs in <b>0.03s</b>: that's <b>${x}× faster</b> 🚀`,
          zero: "No bugs caught 😅 Don't worry, Blueberry Code's automated tests find them all in <b>0.03s</b>.",
          record: "🏆 New record!", ready: "● ready", run: "● debugging…", done: "● build passed ✓" },
    ar: { ranks: ["🐣 متدرّب صيد الأخطاء", "🧑‍💻 مبتدئ حاد النظر", "⚡ محترف سريع", "🫐 أستاذ Blueberry!"],
          vs: (n, avg, x) => `اصطدت كل خطأ في نحو <b>${avg} ثانية</b>. اختبارات Blueberry Code الآلية تجد هذه الأخطاء الـ${n} في <b>0.03 ثانية</b>؛ أي <b>أسرع ${x} مرة</b> 🚀`,
          zero: "لم تصطد أي خطأ 😅 لا تقلق، اختبارات Blueberry Code الآلية تجدها كلها في <b>0.03 ثانية</b>.",
          record: "🏆 رقم قياسي جديد!", ready: "● ready", run: "● debugging…", done: "● build passed ✓" }
  };
  const lang = () => (TXT[document.documentElement.lang] ? document.documentElement.lang : "fa");

  let best = 0; try { best = +localStorage.getItem(BEST_KEY) || 0; } catch (e) {}
  $("bhBest").textContent = best;

  let running = false, start = 0, raf = 0, spawnT = 0, caught = 0, missed = 0, reactions = [], last = null;

  function flash(line, cls) { line.classList.remove("ok", "bad"); void line.offsetWidth; line.classList.add(cls); setTimeout(() => line.classList.remove(cls), 600); }

  function spawn() {
    if (!running) return;
    const elapsed = performance.now() - start;
    const free = lines.filter(l => !l.querySelector(".bh-bug"));
    if (free.length) {
      const line = free[Math.floor(Math.random() * free.length)];
      const bug = document.createElement("button");
      bug.type = "button"; bug.className = "bh-bug";
      bug.setAttribute("aria-label", "bug");
      bug.textContent = BUGS[Math.floor(Math.random() * BUGS.length)];
      bug.style.setProperty("--x", (18 + Math.random() * 72).toFixed(1) + "%");
      const life = Math.max(650, 1300 - elapsed * 0.045);   // هرچی جلوتر، باگ‌ها فرزتر
      bug.style.setProperty("--life", life + "ms");
      const born = performance.now();
      const kill = setTimeout(() => {
        if (!bug.isConnected) return;
        bug.remove(); missed++; flash(line, "bad");
      }, life);
      bug.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (!running || bug.classList.contains("hit")) return;
        clearTimeout(kill);
        reactions.push(performance.now() - born);
        caught++; $("bhScore").textContent = caught;
        bug.classList.add("hit"); bug.textContent = "💥";
        flash(line, "ok");
        const plus = document.createElement("span"); plus.className = "bh-plus"; plus.textContent = "+1";
        plus.style.setProperty("--x", bug.style.getPropertyValue("--x")); line.appendChild(plus);
        setTimeout(() => plus.remove(), 700);
        setTimeout(() => bug.remove(), 260);
      });
      line.appendChild(bug);
    }
    const gap = Math.max(380, 820 - elapsed * 0.03);
    spawnT = setTimeout(spawn, gap);
  }

  function tick() {
    const left = Math.max(0, DURATION - (performance.now() - start));
    $("bhTime").textContent = (left / 1000).toFixed(1);
    $("bhTimebar").style.transform = `scaleX(${left / DURATION})`;
    if (left <= 0) return end();
    raf = requestAnimationFrame(tick);
  }

  function begin() {
    running = true; caught = 0; missed = 0; reactions = [];
    $("bhScore").textContent = 0;
    $("bhStart").classList.remove("show"); $("bhResult").classList.remove("show");
    $("bhStatus").textContent = TXT[lang()].run;
    game.classList.add("playing");
    code.querySelectorAll(".bh-bug").forEach(b => b.remove());
    start = performance.now();
    tick(); spawnT = setTimeout(spawn, 350);
  }

  function end() {
    running = false; cancelAnimationFrame(raf); clearTimeout(spawnT);
    game.classList.remove("playing");
    code.querySelectorAll(".bh-bug").forEach(b => b.remove());
    last = { caught, missed, avg: reactions.length ? reactions.reduce((a, b) => a + b, 0) / reactions.length / 1000 : 0 };
    last.record = caught > best;
    if (last.record) { best = caught; $("bhBest").textContent = best; try { localStorage.setItem(BEST_KEY, best); } catch (e) {} }
    renderResult();
    $("bhResult").classList.add("show");
    $("bhStatus").textContent = TXT[lang()].done;
  }

  function renderResult() {
    if (!last) return;
    const t = TXT[lang()];
    const total = last.caught + last.missed;
    const rank = last.caught >= 18 ? 3 : last.caught >= 12 ? 2 : last.caught >= 6 ? 1 : 0;
    $("bhRank").textContent = (last.record && last.caught ? t.record + "  " : "") + t.ranks[rank];
    $("bhRCaught").textContent = last.caught;
    $("bhRMissed").textContent = last.missed;
    $("bhRAvg").textContent = last.avg ? last.avg.toFixed(2) : "–";
    const x = Math.max(2, Math.round((last.avg * total) / 0.03));
    $("bhVersus").innerHTML = last.caught ? t.vs(total, last.avg.toFixed(2), x.toLocaleString(lang() === "en" ? "en" : "fa")) : t.zero;
  }

  $("bhStartBtn").addEventListener("click", begin);
  $("bhAgain").addEventListener("click", begin);
  document.addEventListener("languagechange", () => {
    renderResult();
    $("bhStatus").textContent = running ? TXT[lang()].run : last ? TXT[lang()].done : TXT[lang()].ready;
  });
  // اگه کاربر از بازی دور شد، بازی رو تموم کن
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && running) end(); }, { threshold: 0.15 }).observe(game);
  if (reduce) game.classList.add("calm");
})();
