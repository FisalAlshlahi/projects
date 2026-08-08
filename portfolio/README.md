# Portfolio — بورتفوليو

موقع بورتفوليو شخصي مبني بـ **Next.js 16** و **Tailwind CSS v4** و **TypeScript**، يدعم **العربية والإنجليزية** (مع زر تبديل) والوضع **الليلي/النهاري**.

A personal portfolio built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**. It's **bilingual (Arabic / English)** with a language switch and a **light / dark** theme.

---

## ✏️ كيف أضيف مشاريعي؟ / How do I add my projects?

كل المحتوى (اسمك، نبذتك، مهاراتك، ومشاريعك) موجود في ملف واحد فقط:

All the content (your name, bio, skills, and projects) lives in a single file:

```
lib/content.ts
```

**لإضافة مشروع جديد / To add a new project:** افتح `lib/content.ts`، وانسخ أي عنصر داخل مصفوفة `projects`، ثم عدّل قيمه:

```ts
{
  id: "my-new-project",              // معرّف فريد / unique id
  title: { ar: "اسم المشروع", en: "Project name" },
  description: { ar: "وصف قصير", en: "Short description" },
  tags: ["Next.js", "React"],        // التقنيات / technologies
  icon: "🚀",                         // إيموجي / emoji
  gradient: "linear-gradient(135deg, #6366f1, #9333ea)",
  liveUrl: "https://...",            // رابط المشروع (أو "" للإخفاء)
  githubUrl: "https://github.com/...",
},
```

> لا تحتاج تعديل أي ملف آخر — الموقع يتحدث تلقائياً.
> No other file needs editing — the site updates automatically.

---

## 🚀 التشغيل محلياً / Run locally

```bash
cd portfolio
npm install
npm run dev
```

ثم افتح / then open: http://localhost:3000

## 🏗️ بناء الإنتاج / Production build

```bash
npm run build
npm start
```

---

## ▲ النشر على Vercel / Deploy on Vercel

بما أن هذا المشروع داخل مجلد فرعي (`portfolio/`) في المستودع، لازم تضبط مجلد الجذر عند النشر:

Because this project lives in a subfolder (`portfolio/`) of the repo, set the **Root Directory** when deploying:

1. في Vercel اختر **Add New → Project** واختر مستودع `projects`.
   In Vercel, choose **Add New → Project** and pick the `projects` repo.
2. في إعدادات المشروع، عيّن **Root Directory** = `portfolio`.
   In the project settings, set **Root Directory** to `portfolio`.
3. Framework Preset سيتعرّف تلقائياً على **Next.js**. اضغط **Deploy**.
   The Framework Preset will auto-detect **Next.js**. Click **Deploy**.

> بعد كل `git push` إلى الفرع، Vercel ينشر التحديث تلقائياً.
> After every `git push` to the branch, Vercel redeploys automatically.

---

## 📁 هيكل الملفات / Project structure

```
portfolio/
├─ app/
│  ├─ layout.tsx        # الهيكل العام + الخطوط + اللغة/الثيم
│  ├─ page.tsx          # الصفحة الرئيسية (تجميع الأقسام)
│  └─ globals.css       # الألوان والأنماط العامة
├─ components/          # مكوّنات الواجهة (Navbar, Hero, Projects, ...)
│  └─ providers.tsx     # منطق تبديل اللغة والوضع الليلي
└─ lib/
   └─ content.ts        # ⭐ كل المحتوى — عدّل هنا
```
