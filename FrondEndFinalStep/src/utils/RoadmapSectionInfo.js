const roadmapSteps = {
  ar: [
    {
      number: 1,
      title: "الفكرة والعصف الذهني",
      description:
        "حدد مفهوم مشروعك، وتعرف على المشكلات التي يجب حلها، واستكشف الحلول الممكنة",
      tasks: [
        "حدد مشكلة تستحق الحل",
        "اجمع المعلومات الأساسية",
        "حدد الأهداف الرئيسية",
      ],
      tools: [
        { name: "Trello", url: "https://trello.com" },
        { name: "Miro", url: "https://miro.com" },
      ],
    },
    {
      number: 2,
      title: "تحليل المتطلبات",
      description: "وثق المتطلبات الوظيفية وغير الوظيفية بالتفصيل",
      tasks: [
        "حدد أصحاب المصلحة والمستخدمين",
        "حدد المتطلبات الوظيفية",
        "حدد المتطلبات غير الوظيفية",
      ],
      tools: [
        { name: "Lucidchart", url: "https://lucidchart.com" },
        { name: "Draw.io", url: "https://draw.io" },
      ],
    },
    {
      number: 3,
      title: "التصميم",
      description: "أنشئ المخطط المعماري لنظامك",
      tasks: [
        "أنشئ مخطط بنية النظام",
        "صمم مخطط قاعدة البيانات",
        "أنشئ النماذج الأولية والمخططات",
      ],
      tools: [
        { name: "Draw.io", url: "https://draw.io" },
        { name: "Figma", url: "https://figma.com" },
      ],
    },
    {
      number: 4,
      title: "التخطيط والإعداد",
      description: "قم بإعداد بيئة التطوير وأنشئ الجدول الزمني للمشروع",
      tasks: [
        "إعداد بيئة التطوير",
        "تهيئة مستودع التحكم في الإصدارات",
        "إنشاء جدول المشروع مع المعالم الرئيسية",
      ],
      tools: [
        { name: "VS Code", url: "https://code.visualstudio.com" },
        { name: "Git", url: "https://git-scm.com" },
      ],
    },
    {
      number: 5,
      title: "التنفيذ",
      description: "اكتب كوداً نظيفاً وموثقاً باتباع أفضل الممارسات",
      tasks: [
        "إنشاء هيكل المشروع",
        "تنفيذ الميزات الأساسية",
        "كتابة كود نظيف وموثق",
      ],
      tools: [
        { name: "VS Code", url: "https://code.visualstudio.com" },
        { name: "Stack Overflow", url: "https://stackoverflow.com" },
      ],
    },
    {
      number: 6,
      title: "الاختبار وضمان الجودة",
      description: "اختبر تطبيقك بشكل شامل لتحديد وإصلاح الأخطاء",
      tasks: [
        "كتابة اختبارات الوحدة",
        "إجراء اختبار التكامل",
        "إجراء اختبار قبول المستخدم",
      ],
      tools: [
        { name: "Selenium", url: "https://selenium.dev" },
        { name: "Jest", url: "https://jestjs.io" },
      ],
    },
    {
      number: 7,
      title: "النشر",
      description: "انشر تطبيقك في بيئة الإنتاج",
      tasks: ["النشر في بيئة الإنتاج", "إعداد بيئة الإنتاج", "إطلاق التطبيق"],
      tools: [
        { name: "Netlify", url: "https://netlify.com" },
        { name: "Heroku", url: "https://heroku.com" },
      ],
    },
    {
      number: 8,
      title: "التوثيق والعرض التقديمي",
      description: "أنشئ توثيقاً شاملاً وجهز عرضك التقديمي للمشروع",
      tasks: [
        "كتابة دليل المستخدم",
        "إنشاء التوثيق الفني",
        "إعداد شرائح العرض التقديمي",
      ],
      tools: [
        { name: "Canva", url: "https://canva.com" },
        { name: "Read the Docs", url: "https://readthedocs.org" },
      ],
    },
    {
      number: 9,
      title: "التسليم النهائي",
      description: "تأكد من إكمال جميع المتطلبات قبل التقديم",
      tasks: [
        "الكود المصدري الكامل",
        "التوثيق الفني",
        "العرض التقديمي للمشروع",
      ],
      tools: [
        { name: "Zotero", url: "https://zotero.org" },
        { name: "Grammarly", url: "https://grammarly.com" },
      ],
    },
  ],
  en: [
    {
      number: 1,
      title: "Ideation and Brainstorming",
      description:
        "Define your project concept, identify problems to solve, and explore possible solutions",
      tasks: [
        "Identify a problem worth solving",
        "Gather basic information",
        "Define main objectives",
      ],
      tools: [
        { name: "Trello", url: "https://trello.com" },
        { name: "Miro", url: "https://miro.com" },
      ],
    },
    {
      number: 2,
      title: "Requirements Analysis",
      description:
        "Document functional and non-functional requirements in detail",
      tasks: [
        "Identify stakeholders and users",
        "Define functional requirements",
        "Define non-functional requirements",
      ],
      tools: [
        { name: "Lucidchart", url: "https://lucidchart.com" },
        { name: "Draw.io", url: "https://draw.io" },
      ],
    },
    {
      number: 3,
      title: "Design",
      description: "Create the architecture blueprint for your system",
      tasks: [
        "Create system architecture diagram",
        "Design database schema",
        "Create prototypes and mockups",
      ],
      tools: [
        { name: "Draw.io", url: "https://draw.io" },
        { name: "Figma", url: "https://figma.com" },
      ],
    },
    {
      number: 4,
      title: "Planning and Setup",
      description: "Set up development environment and create project timeline",
      tasks: [
        "Set up development environment",
        "Initialize version control repository",
        "Create project schedule with milestones",
      ],
      tools: [
        { name: "VS Code", url: "https://code.visualstudio.com" },
        { name: "Git", url: "https://git-scm.com" },
      ],
    },
    {
      number: 5,
      title: "Implementation",
      description: "Write clean, documented code following best practices",
      tasks: [
        "Create project structure",
        "Implement core features",
        "Write clean and documented code",
      ],
      tools: [
        { name: "VS Code", url: "https://code.visualstudio.com" },
        { name: "Stack Overflow", url: "https://stackoverflow.com" },
      ],
    },
    {
      number: 6,
      title: "Testing and Quality Assurance",
      description: "Thoroughly test your application to identify and fix bugs",
      tasks: [
        "Write unit tests",
        "Perform integration testing",
        "Perform user acceptance testing",
      ],
      tools: [
        { name: "Selenium", url: "https://selenium.dev" },
        { name: "Jest", url: "https://jestjs.io" },
      ],
    },
    {
      number: 7,
      title: "Deployment",
      description: "Deploy your application to the production environment",
      tasks: [
        "Deploy to production environment",
        "Set up production environment",
        "Launch the application",
      ],
      tools: [
        { name: "Netlify", url: "https://netlify.com" },
        { name: "Heroku", url: "https://heroku.com" },
      ],
    },
    {
      number: 8,
      title: "Documentation and Presentation",
      description:
        "Create comprehensive documentation and prepare your project presentation",
      tasks: [
        "Write user documentation",
        "Create technical documentation",
        "Prepare presentation slides",
      ],
      tools: [
        { name: "Canva", url: "https://canva.com" },
        { name: "Read the Docs", url: "https://readthedocs.org" },
      ],
    },
    {
      number: 9,
      title: "Final Delivery",
      description:
        "Ensure you have all requirements completed before submission",
      tasks: [
        "Complete source code",
        "Technical documentation",
        "Project presentation",
      ],
      tools: [
        { name: "Zotero", url: "https://zotero.org" },
        { name: "Grammarly", url: "https://grammarly.com" },
      ],
    },
  ],
};
export default roadmapSteps;
