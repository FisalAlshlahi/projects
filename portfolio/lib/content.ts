// =============================================================
//  محتوى البورتفوليو — عدّل هذا الملف فقط لتحديث موقعك
//  Portfolio content — edit ONLY this file to update your site
// =============================================================
//
//  كل نص مكتوب بلغتين: { ar: "بالعربية", en: "in English" }
//  Every text is bilingual: { ar: "...", en: "..." }
//
//  ▸ لإضافة مشروع جديد: انسخ أي عنصر من مصفوفة projects بالأسفل
//    وغيّر بياناته. مو محتاج تعدّل أي ملف ثاني.
//  ▸ To add a new project: copy any item in the `projects` array
//    below and change its values. No other file needs editing.
// =============================================================

export type Locale = "ar" | "en";
export type LocalizedText = Record<Locale, string>;

export interface Project {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[]; // التقنيات المستخدمة / technologies used
  icon: string; // إيموجي يمثّل المشروع / an emoji for the project
  gradient: string; // تدرّج لوني (CSS) لرأس البطاقة / CSS gradient for the card header
  liveUrl?: string; // رابط المشروع المباشر / live demo URL
  githubUrl?: string; // رابط الكود على GitHub / GitHub repo URL
}

// ===== معلوماتك الشخصية / Your personal info =====
export const profile = {
  name: { ar: "فيصل الشلاحي", en: "Faisal Alshlahi" },
  role: { ar: "مطوّر ويب متكامل", en: "Full-Stack Web Developer" },
  initials: "FA", // الحروف اللي تظهر في الشعار والصورة الرمزية
  tagline: {
    ar: "أبني تطبيقات ويب عصرية وسريعة باستخدام Next.js وReact — من الفكرة إلى الإطلاق.",
    en: "I build fast, modern web apps with Next.js and React — from idea to launch.",
  },
  bio: {
    ar: "مطوّر ويب شغوف بصناعة منتجات رقمية تحلّ مشاكل حقيقية. أعمل على الواجهات الأمامية والخلفية باستخدام أحدث التقنيات، مع تركيز على تجربة المستخدم والأداء والتصميم النظيف.",
    en: "A web developer passionate about building digital products that solve real problems. I work across the front end and back end with modern tools, focusing on user experience, performance, and clean design.",
  },
  location: { ar: "السعودية", en: "Saudi Arabia" },
  email: "pcfisal89@gmail.com",
  // روابط التواصل — بدّل # بروابطك (اترك القيمة فارغة "" لإخفاء الرابط)
  // Social links — replace # with your links (use "" to hide a link)
  social: {
    github: "https://github.com/fisalalshlahi",
    linkedin: "#",
    twitter: "#",
  },
};

// ===== المهارات والتقنيات / Skills & technologies =====
export const skills: { name: string; icon: string }[] = [
  { name: "Next.js", icon: "▲" },
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "🟦" },
  { name: "JavaScript", icon: "🟨" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Supabase", icon: "🟢" },
  { name: "Node.js", icon: "🟩" },
  { name: "Git & GitHub", icon: "🐙" },
  { name: "HTML & CSS", icon: "🌐" },
];

// ===== المشاريع / Projects =====
// أول مشروع (منصة التمريض) حقيقي من مستودعك. البقية أمثلة — بدّلها بمشاريعك.
// The first project (nursing platform) is real from your repo. The rest are
// examples — replace them with your own projects.
export const projects: Project[] = [
  {
    id: "nursing-platform",
    title: {
      ar: "منصة التقييم التمريضي",
      en: "Nursing Assessment Platform",
    },
    description: {
      ar: "منصة لتقييم طلاب التمريض في التدريب السريري: تسجيل حالات المرضى والتشخيصات والعلامات الحيوية، مع نظام أدوار (طالب/مشرف/مدير) ومصادقة عبر Supabase.",
      en: "A platform for assessing nursing students during clinical training: record patient cases, diagnoses, and vital signs, with role-based access (student/supervisor/admin) and Supabase authentication.",
    },
    tags: ["Next.js", "Supabase", "Tailwind CSS", "TypeScript"],
    icon: "🏥",
    gradient: "linear-gradient(135deg, #10b981, #0f766e)",
    liveUrl: "",
    githubUrl: "https://github.com/fisalalshlahi/projects",
  },
  {
    id: "project-two",
    title: {
      ar: "مشروعك الثاني",
      en: "Your Second Project",
    },
    description: {
      ar: "وصف قصير للمشروع يوضّح فكرته وأهم مميزاته. عدّل هذا النص في ملف lib/content.ts.",
      en: "A short description explaining the idea and key features. Edit this text in lib/content.ts.",
    },
    tags: ["React", "Node.js"],
    icon: "🚀",
    gradient: "linear-gradient(135deg, #6366f1, #9333ea)",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "project-three",
    title: {
      ar: "مشروعك الثالث",
      en: "Your Third Project",
    },
    description: {
      ar: "وصف قصير للمشروع يوضّح فكرته وأهم مميزاته. عدّل هذا النص في ملف lib/content.ts.",
      en: "A short description explaining the idea and key features. Edit this text in lib/content.ts.",
    },
    tags: ["JavaScript", "CSS"],
    icon: "🎨",
    gradient: "linear-gradient(135deg, #f43f5e, #f97316)",
    liveUrl: "#",
    githubUrl: "#",
  },
];

// ===== نصوص الواجهة (عناوين الأقسام والأزرار) / UI strings =====
export const ui = {
  nav: {
    about: { ar: "نبذة", en: "About" },
    skills: { ar: "المهارات", en: "Skills" },
    projects: { ar: "المشاريع", en: "Projects" },
    contact: { ar: "تواصل", en: "Contact" },
  },
  hero: {
    greeting: { ar: "مرحباً، أنا", en: "Hi, I'm" },
    ctaProjects: { ar: "شاهد مشاريعي", en: "View my work" },
    ctaContact: { ar: "تواصل معي", en: "Get in touch" },
  },
  sections: {
    aboutKicker: { ar: "من أنا", en: "About me" },
    about: { ar: "نبذة عني", en: "About Me" },
    skillsKicker: { ar: "ماذا أستخدم", en: "What I use" },
    skills: { ar: "المهارات والتقنيات", en: "Skills & Technologies" },
    projectsKicker: { ar: "أعمالي", en: "My work" },
    projects: { ar: "المشاريع", en: "Projects" },
    projectsSubtitle: {
      ar: "مجموعة مختارة من المشاريع التي عملت عليها.",
      en: "A selection of projects I have worked on.",
    },
    contact: { ar: "لنعمل معاً", en: "Let's work together" },
    contactSubtitle: {
      ar: "عندك فكرة أو فرصة عمل؟ يسعدني تواصلك في أي وقت.",
      en: "Have an idea or an opportunity? I'd love to hear from you.",
    },
  },
  about: {
    location: { ar: "الموقع", en: "Location" },
    email: { ar: "البريد", en: "Email" },
  },
  buttons: {
    live: { ar: "معاينة", en: "Live" },
    code: { ar: "الكود", en: "Code" },
    sendEmail: { ar: "أرسل رسالة", en: "Send a message" },
  },
  footer: {
    builtWith: {
      ar: "بُني باستخدام Next.js و Tailwind CSS",
      en: "Built with Next.js & Tailwind CSS",
    },
  },
};
