

const toolCategories = {
  ar: [
    {
      title: "أدوات البحث والمراجعة الأدبية",
      tools: [
        {
          name: "Consensus",
          description:
            "يساعد في تلخيص الأبحاث العلمية وإيجاد الإجماع العلمي حول مواضيع محددة بناءً على الأوراق البحثية المنشورة.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://consensus.app",
        },
        {
          name: "Elicit",
          description:
            "أداة بحثية تعتمد على الذكاء الاصطناعي لاستخراج البيانات وتلخيص الأوراق البحثية وإجراء المراجعات الأدبية.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://elicit.org",
        },
        {
          name: "Scite",
          description:
            "يحلل الاقتباسات في الأبحاث العلمية لتحديد ما إذا كانت الدراسات تدعم أو تتعارض مع الاستشهادات.",
          pricing: "مدفوع",
          link: "زيارة الموقع",
          url: "https://scite.ai",
        },
      ],
    },
    {
      title: "أدوات البرمجة والتطوير",
      tools: [
        {
          name: "GitHub Copilot",
          description:
            "مساعد برمجي يعمل بالذكاء الاصطناعي يقترح أكوادًا كاملة وسطور برمجية أثناء البرمجة.",
          pricing: "مدفوع",
          link: "زيارة الموقع",
          url: "https://github.com/features/copilot",
        },
        {
          name: "Amazon CodeWhisperer",
          description:
            "مساعد برمجي من أمازون يقدم اقتراحات للكود ويعزز الإنتاجية في التطوير.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://aws.amazon.com/codewhisperer",
        },
        {
          name: "Tabnine",
          description:
            "مساعد برمجي يعمل بالذكاء الاصطناعي لاستكمال الكود يدعم العديد من اللغات والأطر.",
          pricing: "مدفوع",
          link: "زيارة الموقع",
          url: "https://www.tabnine.com",
        },
      ],
    },
    {
      title: "أدوات التصميم والوسائط",
      tools: [
        {
          name: "Midjourney",
          description:
            "يولد صورًا وفنونًا رقمية من أوصاف نصية للمساعدة في التصاميم والعروض التقديمية.",
          pricing: "مدفوع",
          link: "زيارة الموقع",
          url: "https://midjourney.com",
        },
        {
          name: "DALL-E 3",
          description:
            "يخلق صورًا واقعية ورسومات من الأوصاف النصية لاستخدامها في المشروع.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://openai.com/dall-e-3",
        },
        {
          name: "Canva AI",
          description:
            "يقدم ميزات ذكية لتحسين التصاميم وإنشاء العروض التقديمية والمواد البصرية.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://canva.com/ai",
        },
      ],
    },
    {
      title: "أدوات الكتابة والمحتوى",
      tools: [
        {
          name: "ChatGPT",
          description:
            "يساعد في العصف الذهني، صياغة النصوص، تلخيص المحتوى، والمساعدة في البرمجة والكتابة التقنية.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://chat.openai.com",
        },
        {
          name: "Grammarly",
          description:
            "مدقق نحوي وأسلوبي متقدم يساعد في تحسين جودة الكتابة والتأكد من خلو النص من الأخطاء.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://grammarly.com",
        },
        {
          name: "Claude",
          description:
            "يساعد في تحليل المستندات الطويلة وكتابة الكود النظيف والموثق بشكل جيد.",
          pricing: "مجاني محدود",
          link: "زيارة الموقع",
          url: "https://claude.ai",
        },
      ],
    },
  ],
  en: [
    {
      title: "Research & Literature Review Tools",
      tools: [
        {
          name: "Consensus",
          description:
            "Helps summarize scientific research and find scientific consensus on specific topics based on published research papers.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://consensus.app",
        },
        {
          name: "Elicit",
          description:
            "AI-powered research tool to extract data, summarize research papers, and conduct literature reviews.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://elicit.org",
        },
        {
          name: "Scite",
          description:
            "Analyzes citations in scientific research to determine whether studies support or contradict citations.",
          pricing: "Paid",
          link: "Visit Website",
          url: "https://scite.ai",
        },
      ],
    },
    {
      title: "Programming & Development Tools",
      tools: [
        {
          name: "GitHub Copilot",
          description:
            "AI-powered programming assistant that suggests complete code and programming lines while coding.",
          pricing: "Paid",
          link: "Visit Website",
          url: "https://github.com/features/copilot",
        },
        {
          name: "Amazon CodeWhisperer",
          description:
            "Amazon's programming assistant that provides code suggestions and boosts development productivity.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://aws.amazon.com/codewhisperer",
        },
        {
          name: "Tabnine",
          description:
            "AI-powered code completion assistant supporting multiple languages and frameworks.",
          pricing: "Paid",
          link: "Visit Website",
          url: "https://www.tabnine.com",
        },
      ],
    },
    {
      title: "Design & Media Tools",
      tools: [
        {
          name: "Midjourney",
          description:
            "Generates images and digital art from text descriptions to assist in designs and presentations.",
          pricing: "Paid",
          link: "Visit Website",
          url: "https://midjourney.com",
        },
        {
          name: "DALL-E 3",
          description:
            "Creates realistic images and graphics from text descriptions for use in projects.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://openai.com/dall-e-3",
        },
        {
          name: "Canva AI",
          description:
            "Offers smart features to enhance designs and create presentations and visual materials.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://canva.com/ai",
        },
      ],
    },
    {
      title: "Writing & Content Tools",
      tools: [
        {
          name: "ChatGPT",
          description:
            "Helps with brainstorming, text drafting, content summarization, and assistance in programming and technical writing.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://chat.openai.com",
        },
        {
          name: "Grammarly",
          description:
            "Advanced grammar and style checker that helps improve writing quality and ensure error-free text.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://grammarly.com",
        },
        {
          name: "Claude",
          description:
            "Helps analyze long documents and write clean, well-documented code.",
          pricing: "Free Limited",
          link: "Visit Website",
          url: "https://claude.ai",
        },
      ],
    },
  ],
};

export default toolCategories;
