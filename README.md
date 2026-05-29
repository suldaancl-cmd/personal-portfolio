# 🚀 Personal Portfolio — Karim.dev

بورتفوليو شخصي عصري للمطورين والمبدعين الرقميين — بنيت ب‏ **Astro + Tailwind CSS + GSAP** مع تصميم Dark Neon وأنيميشنات سلسة.

---

## 🎯 ميزات المشروع

| الميزة | التفاصيل |
|---|---|
| **تقنيات** | Astro 5, Tailwind CSS 3, GSAP, Lenis Smooth Scroll |
| **التصميم** | Dark theme + Neon accent (#00f0ff), Mona Sans + Tajawal |
| **الأقسام** | Hero, About, Services (3), Projects (6), Testimonials (4), Contact + Footer |
| **أنيميشن** | Fade-up, stagger, scroll-trigger, particles, floating SVG shapes |
| **SEO** | Schema.org Person, Open Graph, Twitter Cards, canonical, meta tags |
| **أداء** | Responsive كامل, prefers-reduced-motion, ARIA labels |
| **الأداء** | Lighthouse متوقع 95+ بفضل استخدام Astro (Zero JS by default) |

---

## 📁 هيكلة الملفات

```
personal-portfolio/
├── src/
│   ├── pages/index.astro          # الصفحة الرئيسية
│   ├── layouts/Layout.astro         # الـ Layout العام مع GSAP + Lenis
│   ├── components/
│   │   ├── Navbar.astro           # شريط تنقل علوي + موبايل
│   │   ├── Hero.astro             # قسم البطل + particles + stats
│   │   ├── About.astro            # نبذة + مهارات + highlights
│   │   ├── Services.astro         # 3 خدمات مع أيقونات وميزات
│   │   ├── Projects.astro         # 6 مشاريع مع SVG placeholders
│   │   ├── Testimonials.astro     # 4 آراء + شركاء
│   │   ├── Contact.astro          # نموذج تواصل + معلومات
│   │   └── Footer.astro           # تذييل
│   └── styles/global.css            # الأنماط والمكوّنات المخصصة
├── public/                       # الصور والأصول الثابتة
├── dist/                         # الملفات الجاهزة للرفع
├── astro.config.mjs
├── tailwind.config.js
└── package.json
```

---

## ⚙️ طريقة التشغيل والتطوير

```bash
# 1. تثبيت المكوّنات
npm install

# 2. وضع التطوير
npm run dev          # http://localhost:4321

# 3. بناء المشروع للإنتاج
npm run build        # توجد في dist/
npm run preview      # معاينة البناء
```

---

## ✏️ أهم نقاط التعديل

### تغيير البيانات الشخصية
- فتح `src/components/Hero.astro` → غير الاسم والوصف.
- فتح `src/components/About.astro` → غير النص والمهارات.
- فتح `src/layouts/Layout.astro` → غير العنوان والوصف وروابط Social (Schema.org).

### تغيير المشاريع
- فتح `src/components/Projects.astro` → استبدل المصفوفات في مصفوفة `projects`.
- لإضافة صور حقيقية: استبدل `div` الـ SVG gradient ب‏ `<img src="/images/project.jpg" />` وانسخ الصور في `public/images/`.

### تغيير الخدمات
- فتح `src/components/Services.astro` → استبدل مصفوفة `services`.

### تغيير آراء العملاء
- فتح `src/components/Testimonials.astro` → استبدل مصفوفة `testimonials` وـ `clients`.

### تغيير معلومات التواصل
- فتح `src/components/Contact.astro` → غير البريد، الهاتف، وروابط Social.
- لربط النموذج بخدمة خارجية (Formspree / Getform / EmailJS): أضف `action="https://formspree.io/f/YOUR_ID"` على وسم `<form>` وأزل script التابع للصحة.

### تغيير الألوان
- فتح `tailwind.config.js` → غير قيمة `neon.DEFAULT` من `#00f0ff` إلى اللون المفضّل.
- الألوان مربوطة ب‏ CSS variables في `src/styles/global.css` أيضًا.

---

## 💾 الرفع على الاستضافة

### Vercel (الأسهل والأسرع)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
اسحب مجلد `dist/` وارفعه مباشرة أو اربط بـ Git.

### GitHub Pages
غير `site` في `astro.config.mjs` إلى رابط GitHub Pages الخاص بك.

---

## 💰 السعر المقترح للبيع

| النسخة | السعر |
|---|---|
| القالب الجاهز (بدون تعديل) | **$300 – $500** |
| تعديل البيانات + الصور + الألوان | **$500 – $800** |
| إضافة بلاغ (blog) أو CMS | **+‏$200 – $400** |
| إضافة نموذج تواصل متصل | **+‏$100 – $200** |

> **السعر المقترح للبيع: $300 – $800** ( بحسب المتطلبات )

---

## ✅ قائمة الفحص التقني

- [x] Astro 5 مع SSR/SSG
- [x] Tailwind CSS 3 مع ألوان مخصصة
- [x] GSAP animations (fade-up, stagger, scroll-trigger)
- [x] Lenis smooth scroll
- [x] Mona Sans + Tajawal fonts
- [x] Dark theme + neon accent
- [x] Responsive (mobile-first)
- [x] Accessibility (ARIA, reduced-motion, focus states)
- [x] SEO-ready (meta, OG, Twitter, Schema.org)
- [x] Contact form with validation
- [x] SVG illustrations (no external images)
- [x] Static build ready for any host

---

**Built by Claude Code Agent** — فريق وكلاء كريم 💪🏽
