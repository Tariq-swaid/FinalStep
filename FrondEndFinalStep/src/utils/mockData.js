// Mock data for the StudentProfile component
export const mockProfileData = {
  firstName: "محمد أحمد",
  lastName: "العلي",
  studentId: "202110001",
  gender: "ذكر",
  phone: "0797271355",
  bio: "طالب في علوم الحاسوب مهتم بتطوير الويب وتعلم الآلة أحب العمل على مشاريع مبتكرة ومفيدة.",
  links: [
    { url: "https://github.com/username", icon: "fab fa-github" },
    { url: "https://portfolio.example.com", icon: "fas fa-globe" },
    { url: "https://linkedin.com/in/username", icon: "fab fa-linkedin" },
  ],
  interests: [
    "تطوير الويب",
    "تعلم الآلة",
    "الأمن السيبراني",
    "تطوير التطبيقات",
    "قواعد البيانات",
    "الذكاء الاصطناعي",
  ],
  currentStatus: {
    isAvailable: true,
    semester: "الفصل الثاني",
    year: "السنة الثالثة",
  },
  activeProject: {
    title: "نظام إدارة المشاريع الجامعية",
    description:
      "مشروع لتطوير نظام يساعد الطلاب في إدارة مشاريعهم الجامعية وتشكيل الفرق.",
    teamSize: "2",
  },
  pastProjects: [{ title: "تطبيق تعليمي للرياضيات", status: "مكتمل" }],
  techSkills: ["HTML/CSS", "JavaScript", "Python", "React", "Node.js", "SQL"],
  softSkills: ["العمل الجماعي", "القيادة", "إدارة الوقت", "التواصل الفعال"],
  languages: [
    { name: "العربية", level: "اللغة الأم" },
    { name: "الإنجليزية", level: "متقدم" },
  ],
};
