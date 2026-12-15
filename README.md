# Billion-stable

سامانه حسابداری و مدیریت مالی فارسی، راست‌چین، Offline-first و قابل نصب به‌صورت PWA.

## هویت مخزن و انتشار

- **مخزن مرجع و مقصد تمام اصلاحات این پروژه:** https://github.com/mehranbakhtarani-gif/Billion-stable
- **شاخه توسعه و پیش‌نمایش:** `feature/pwa-preview-polish`
- **پیش‌نمایش مستقل:** https://feature.pwa-preview-polish.billion-stable-pwa-preview.pages.dev
- **درخواست بازبینی:** https://github.com/mehranbakhtarani-gif/Billion-stable/pull/1

نام‌های `Billion.co` و `Billion-app` در برخی فایل‌ها و مستندات قدیمی باقی مانده‌اند و به‌تنهایی مرجع انتخاب مخزن یا مقصد انتشار نیستند. تا زمان یکپارچه‌سازی کامل اسناد، هر تغییر این شاخه باید فقط در مخزن `Billion-stable` انجام شود. شاخه `main` و انتشار اصلی بدون مجوز صریح تغییر نمی‌کنند.

## توسعه محلی

پیش‌نیاز: Node.js مطابق نسخه CI (در گردش کار فعلی 24.12.0).

```bash
npm ci
npm run dev
```

## اعتبارسنجی

```bash
npm run lint
npm run lint:eslint
npm test
npm run build
```

## PWA و ایمنی داده

پیکربندی PWA با Vite و Workbox تولید می‌شود. موفقیت Build یا precache به‌تنهایی اثبات نصب واقعی روی دستگاه، اجرای پایدار Service Worker پس از راه‌اندازی مجدد، یا همگام‌سازی عملیاتی سه دستگاه نیست. این موارد باید جداگانه در Chrome Android و دستگاه‌های واقعی آزموده و ثبت شوند.

برای جلوگیری از از دست رفتن اطلاعات، Restore یا همگام‌سازی اولیه نباید جایگزین پشتیبان‌گیری و بررسی اختلاف داده‌ها شود. هیچ آزمایش staging یا production نباید بدون مجوز و دسترسی عملیاتی مناسب اجرا شود.
