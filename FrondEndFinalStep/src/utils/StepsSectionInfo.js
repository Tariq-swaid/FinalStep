const steps = {
  ar: [
    {
      number: 1,
      title: "البحث واختيار الموضوع",
      description:
        "اختر موضوعًا يتوافق مع اهتماماتك، مهاراتك، وأهدافك المهنية مع مراعاة الجدوى الزمنية.",
      checklist: [
        "حدد اهتماماتك ونقاط قوتك",
        "ابحث في الاتجاهات الحالية بمجال تخصصك",
        "استشر الأساتذة والمحترفين",
        "قيم الجدوى (الوقت، الموارد، التعقيد)",
        "تأكد من أن الموضوع له نطاق كافٍ ولكن ليس واسعًا جدًا",
        "تحقق من وجود مشاريع مشابهة للاستفادة منها",
      ],
      resources: [
        { name: "جوجل سكولار", url: "https://scholar.google.com" },
        { name: "ResearchGate", url: "https://www.researchgate.net" },
        { name: "IEEE Xplore", url: "https://ieeexplore.ieee.org" },
      ],
    },
    {
      number: 2,
      title: "المراجعة الأدبية",
      description:
        "افهم الأبحاث والحلول الحالية لتحديد الفجوات التي يمكن لمشروعك معالجتها.",
      checklist: [
        "ابحث في قواعد البيانات الأكاديمية عن الأعمال ذات الصلة",
        "اقرأ 10-15 بحثًا ذا صلة على الأقل",
        "حدد فجوات البحث والفرص",
        "لخص النتائج الرئيسية والمنهجيات",
        "وثق مراجعتك الأدبية بشكل صحيح",
      ],
      resources: [
        { name: "Zotero", url: "https://www.zotero.org" },
        { name: "Connected Papers", url: "https://www.connectedpapers.com" },
        { name: "Mendeley", url: "https://www.mendeley.com" },
      ],
    },
    {
      number: 3,
      title: "تحديد المتطلبات والنطاق",
      description: "حدد المتطلبات الوظيفية وغير الوظيفية لمشروعك بوضوح.",
      checklist: [
        "حدد المتطلبات الوظيفية",
        "حدد المتطلبات غير الوظيفية (الأداء، الأمان)",
        "أنشئ قصص المستخدم أو حالات الاستخدام",
        "حدد حدود المشروع بوضوح",
        "رتب الأولويات للميزات",
      ],
      resources: [
        { name: "Miro (للعصف الذهني)", url: "https://miro.com" },
        { name: "Trello", url: "https://trello.com" },
        { name: "Jira", url: "https://www.atlassian.com/software/jira" },
      ],
    },
    {
      number: 4,
      title: "اختيار مجموعة التقنيات",
      description: "اختر التقنيات المناسبة بناءً على متطلبات مشروعك ومهاراتك.",
      checklist: [
        "ابحث في التقنيات المتاحة",
        "ضع في الاعتبار منحنى التعلم مقابل الإمكانيات",
        "تحقق من دعم المجتمع والتوثيق",
        "قيم متطلبات الترخيص",
        "اختبر توافق التقنيات",
      ],
      resources: [
        { name: "StackShare", url: "https://stackshare.io" },
        { name: "GitHub Topics", url: "https://github.com/topics" },
        { name: "freeCodeCamp (للتعلم)", url: "https://www.freecodecamp.org" },
      ],
    },
    {
      number: 5,
      title: "إنشاء خطة المشروع والجدول الزمني",
      description: "طور جدولًا زمنيًا واقعيًا مع معالم لتتبع تقدمك بشكل فعال.",
      checklist: [
        "قسّم المشروع إلى مراحل/مهام",
        "قدّر الوقت لكل مهمة",
        "حدد المعالم والمواعيد النهائية",
        "خصص وقتًا احتياطيًا للمشكلات غير المتوقعة",
        "شارك الخطة مع مشرفك",
      ],
      resources: [
        { name: "Asana", url: "https://asana.com" },
        { name: "Notion", url: "https://www.notion.so" },
        {
          name: "Microsoft Project",
          url: "https://www.microsoft.com/en-us/microsoft-365/project/project-management-software",
        },
      ],
    },
  ],
  en: [
    {
      number: 1,
      title: "Research & Topic Selection",
      description:
        "Choose a topic that aligns with your interests, skills, and career goals while considering feasibility.",
      checklist: [
        "Identify your interests and strengths",
        "Research current trends in your field",
        "Consult with professors and professionals",
        "Evaluate feasibility (time, resources, complexity)",
        "Ensure the topic has adequate scope but is not too broad",
        "Check for similar projects to learn from",
      ],
      resources: [
        { name: "Google Scholar", url: "https://scholar.google.com" },
        { name: "ResearchGate", url: "https://www.researchgate.net" },
        { name: "IEEE Xplore", url: "https://ieeexplore.ieee.org" },
      ],
    },
    {
      number: 2,
      title: "Literature Review",
      description:
        "Understand current research and solutions to identify gaps your project can address.",
      checklist: [
        "Search academic databases for relevant work",
        "Read at least 10-15 related papers",
        "Identify research gaps and opportunities",
        "Summarize key findings and methodologies",
        "Document your literature review properly",
      ],
      resources: [
        { name: "Zotero", url: "https://www.zotero.org" },
        { name: "Connected Papers", url: "https://www.connectedpapers.com" },
        { name: "Mendeley", url: "https://www.mendeley.com" },
      ],
    },
    {
      number: 3,
      title: "Define Requirements & Scope",
      description: "Clearly define functional and non-functional requirements for your project.",
      checklist: [
        "Define functional requirements",
        "Define non-functional requirements (performance, security)",
        "Create user stories or use cases",
        "Establish project boundaries clearly",
        "Prioritize features",
      ],
      resources: [
        { name: "Miro (Brainstorming)", url: "https://miro.com" },
        { name: "Trello", url: "https://trello.com" },
        { name: "Jira", url: "https://www.atlassian.com/software/jira" },
      ],
    },
    {
      number: 4,
      title: "Choose Technology Stack",
      description: "Select appropriate technologies based on your project requirements and skills.",
      checklist: [
        "Research available technologies",
        "Consider learning curve vs. capabilities",
        "Check community support and documentation",
        "Evaluate licensing requirements",
        "Test technology compatibility",
      ],
      resources: [
        { name: "StackShare", url: "https://stackshare.io" },
        { name: "GitHub Topics", url: "https://github.com/topics" },
        { name: "freeCodeCamp (Learning)", url: "https://www.freecodecamp.org" },
      ],
    },
    {
      number: 5,
      title: "Create Project Plan & Timeline",
      description: "Develop a realistic schedule with milestones to track your progress effectively.",
      checklist: [
        "Break the project into phases/tasks",
        "Estimate time for each task",
        "Set milestones and deadlines",
        "Allocate buffer time for unexpected issues",
        "Share the plan with your supervisor",
      ],
      resources: [
        { name: "Asana", url: "https://asana.com" },
        { name: "Notion", url: "https://www.notion.so" },
        {
          name: "Microsoft Project",
          url: "https://www.microsoft.com/en-us/microsoft-365/project/project-management-software",
        },
      ],
    },
  ]
};
export default steps;
