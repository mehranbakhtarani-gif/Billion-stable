> **Current audit update — 2026-12-06:** This document's earlier commit references, branch statements, and migration/device notes are historical. The current state is recorded in `MIGRATION_FIREBASE_TO_SUPABASE.md` under **Current verified state — 2026-12-06**. The project remains **NOT PRODUCTION READY**: the audit PR is draft, the deployed Worker still has the old local rate-limit fallback, only one active admin device is enrolled, and physical three-device E2E plus live Worker/RBAC/offline-restore tests remain outstanding. No production code, database migration, or deployment was changed by this audit.

# گواهی وضعیت آمادگی انتشار (`RELEASE_READINESS.md`)

- **مخزن مرجع پروژه:** `https://github.com/mehranbakhtarani-gif/Billion-stable` (`mehranbakhtarani-gif/Billion-stable`). شاخه کاری این ممیزی `feature/pwa-preview-polish` است؛ `main` و Production بدون مجوز جداگانه تغییر نمی‌کنند.
- **آخرین کامیت `main` که پیش از این اصلاح مستندات، CI و Pages روی آن موفق بودند:** `ab448eef0a4332cd06c4773c6f9e95615d0c7435` (`2026-12-03T12:24:01Z`؛ CI Run `47105232063` و Pages Run `47105232010` هر دو موفق). این اصلاح فقط مستندات و فایل‌های Manifest/Checksum را تغییر می‌دهد و باید جداگانه در Actions اعتبارسنجی شود.
- **کامیت مبنای اولیه فهرست مسیرهای Manifest (`baseCommit`):** `91071c17fc68f4bc1fd3e2dc563e813ac818e708`؛ این فیلد فقط مبنای تاریخی فهرست مسیرهاست، نه ادعای یکسان‌بودن محتوای فایل‌ها یا Git Blob IDها.
- **وضعیت مخزن Git محلی:** پوشه `.git` در `/app/applet` وجود ندارد و بنابراین وضعیت/تغییرات محلی از آن کانتینر قابل اثبات نیست. وضعیت واقعی شاخه `main` از GitHub بررسی می‌شود؛ هیچ شاخه جدیدی ساخته یا انتخاب نشده است. استقرار و مهاجرت زنده خارج از محدوده این اصلاح‌اند.
- **تفکیک دقیق محیط‌های Node.js / npm:**
  - **GitHub Actions CI و Pages (`ubuntu-latest`):** اجرای زنده روی **Node.js `24.12.0` / npm `11.6.2`**:
    - آخرین کامیت تأییدشده پیش از این اصلاح (`ab448eef`): CI شماره **`47105232063`** (TypeScript، ESLint، تست‌ها، Build و Manifest/SHA-256 همگی موفق) و GitHub Pages شماره **`47105232010`** (`build` و `deploy` موفق).
    - کامیت قبلی (`97448a9`): CI شماره **`47102770235`** و Pages شماره **`47102770311`** (هر دو موفق).
    - مبنای اولیه (`91071c17`): CI شماره **`47099502471`** و Pages شماره **`47099502589`** (هر دو موفق).
  - **کانتینر محلی (`/app/applet`):** **Node.js `v22.23.5` / npm `10.9.9`** (هنگام اجرای `npm ci` هشدار `EBADENGINE` برای `html2canvas-pro@2.6.6` با شرط `node >=24.0.0` صادر می‌شود).
  - **اجرای جداگانه پیشین با Node `v24.12.0` / npm `11.6.2`:** صرفاً یک اجرای موقت جداگانه پیش از کامیت `91071c17` برای بازتولید `package-lock.json` و بررسی پیش از Push بود.
- **یکپارچگی تحویل:** `MANIFEST.json` شامل ۲۹۰ مسیر و `SHA256SUMS.txt` شامل ۲۹۱ ورودی است. بررسی مستقل Git Tree API تأیید کرد هر ۲۹۰ مسیر Manifest در Git وجود دارند و فقط چهار مسیر `MANIFEST.json`، `SHA256SUMS.txt` و دو ZIP از Manifest مستثنا هستند. اسکریپت verifier به‌تنهایی عضویت تمام مسیرها در Git Tree را بررسی نمی‌کند؛ این تطبیق مسیرها جداگانه انجام شده است. فیلد `baseCommit` همچنان `91071c17` و صرفاً مبنای اولیه فهرست مسیرهاست. ZIP اصلی بازسازی یا دست‌کاری نشده و همچنان Snapshot قدیمی `91071c17` است.
- **وضعیت رسمی فعلی:** **`NOT PRODUCTION READY`** *(موفقیت CI و GitHub Pages به‌تنهایی مجوز اعلام آمادگی Production نیست).*

> **به‌روزرسانی ممیزی 2026-12-15:** مخزن مرجع به‌صورت صریح توسط مالک پروژه `Billion-stable` تأیید شده است. اصلاحات جاری فقط روی شاخه `feature/pwa-preview-polish` انجام می‌شوند. آخرین CI مربوط به کامیت مستنداتی `ac4127b` در سه اجرای شاخه/PR موفق است؛ این موفقیت‌ها گیت‌های عملیاتی و فیزیکی زیر را جایگزین نمی‌کنند.

> **تأکید صریح:** CI (`47105232063`) و GitHub Pages (`47105232010`) روی کامیت پیشین `ab448eef` موفق بوده‌اند؛ با این حال این پروژه همچنان **`NOT PRODUCTION READY`** است تا مهاجرت‌های زنده Supabase (`0001` تا `0015`)، Bootstrap واقعی، استقرار Worker در Staging و E2E سه دستگاه فیزیکی انجام و مستند شوند. QA بصری در Chromium راه‌دور برای موبایل و دسکتاپ انجام شده، اما نصب/فعال‌ماندن Service Worker در دستگاه واقعی هنوز تأیید نشده است. موفقیت CI/Pages جایگزین این گیت‌های عملیاتی نیست.

---

## ۱. ماتریس کنترل‌های راستی‌آزمایی‌شده

| ردیف | معیار فنی | وضعیت | محیط اجرا و دامنه شواهد |
| :---: | :--- | :---: | :--- |
| ۱ | اجرای زنده GitHub Actions CI (`47105232063` روی `ab448eef`؛ قبلی `47102770235` روی `97448a9` و `47099502471` روی `91071c17`) | **PASS** | GitHub Actions: job `verify` موفق؛ TypeScript، ESLint، تست‌ها، Production Build و Manifest/SHA-256 verification همگی passed |
| ۲ | اجرای زنده Build و Deploy در GitHub Pages (`47105232010` روی `ab448eef`؛ قبلی `47102770311` روی `97448a9` و `47099502589` روی `91071c17`) | **PASS** | GitHub Actions: هر دو job `build` و `deploy` موفق |
| ۳ | اجرای محلی (`npm ci --no-audit --no-fund`, `lint`, `lint:eslint`, `test`, `build`) | **PASS (Exit 0)** | کانتینر محلی (Node `v22.23.5` / npm `10.9.9` با هشدار `EBADENGINE` روی `html2canvas-pro`) — ۳۷/۳۷ مجموعه تست |
| ۴ | یکپارچگی Manifest و SHA-256 و تطبیق مسیرهای Git | **PASS (شواهد مجزا)** | ۲۹۰ مسیر Manifest و ۲۹۱ ورودی SHA-256؛ Git Tree API جداگانه تأیید کرده هر ۲۹۰ مسیر Track‌شده‌اند و چهار مسیر خارج از Manifest دقیقاً همان دو فایل کنترلی و دو ZIP هستند. ZIP بازسازی نشده است. |
| ۵ | یکسانی کامل RBAC سه‌نقشی × ۱۶ مجموعه (`worker/index.js`, `server.ts`, Migration `0015`) | **PASS (شبیه‌ساز + SQL)** | `tests/comprehensive-security-rbac-bootstrap-p2p-irr-outbox.test.ts` (Part 1) — تست زنده Staging هنوز **`NOT EXECUTED`** |
| ۶ | حذف کامل Bootstrap با رمز اشتراکی و Out-of-Band Bootstrap یک‌بارمصرف | **PASS (شبیه‌ساز + SQL)** | رد `SHARED_BOOTSTRAP_SECRET_DISABLED`، قفل `expected_device_id` و anti-race (Part 2) — تست زنده Supabase هنوز **`NOT EXECUTED`** |
| ۷ | امنیت رمزنگاری P2P Mesh v3 (`htag3_` / `hmac3_`, PBKDF2+HKDF, Workspace KDF, Canonical JSON) | **PASS (WebCrypto Node)** | رد رمز ضعیف، جداسازی فضای کاری/کلید و Fail-Closed (Part 3) — تست روی ۳ دستگاه فیزیکی هنوز **`NOT EXECUTED`** |
| ۸ | قفل عدد صحیح امن ریالی (`±MAX_SAFE_INTEGER`) در تمام موتورهای مالی | **PASS (تست واحد)** | `moneyMath`, `accountingEngine`, `enterpriseAccounting`, `inventoryCostingEngine`, `sandboxEngine`, `iranStatutoryParams` (Part 4) |
| ۹ | راستی‌آزمایی Fail-Closed آرشیو Outbox و بازیابی ایمن از Remote Restore | **PASS (mock IDB/Dexie)** | رد IDB ناموجود، خطای تراکنش، آرشیو ناقص و حفظ بکاپ+آرشیو در شکست `applyRemoteImport` (Part 5) |
| ۱۰ | اجرای زنده مهاجرت‌های SQL `0001` تا `0015` روی PostgreSQL واقعی Supabase | **NOT EXECUTED** | هیچ اتصالی به Supabase زنده برقرار نشده است |
| ۱۱ | استقرار Cloudflare Worker Staging و اجرای تست زنده منفی RBAC و Bootstrap واقعی | **NOT EXECUTED** | هیچ تغییری در Cloudflare زنده انجام نشده است |
| ۱۲ | QA بصری Chromium راه‌دور (موبایل 390×844 و دسکتاپ 1440×850) | **PASS (محدود)** | بررسی DOM، چیدمان و وضعیت رندر انجام شد؛ محیط راه‌دور پایدارسازی Service Worker را اثبات نمی‌کند و آزمون روی مرورگر/دستگاه محلی کاربر انجام نشده است |\n| ۱۳ | E2E زنده روی ۳ دستگاه فیزیکی و تأیید نصب/آفلاین PWA | **NOT EXECUTED** | همگام‌سازی فیزیکی سه دستگاه، نصب PWA و کنترل Service Worker پس از بستن/بازکردن مرورگر همچنان نیازمند آزمون واقعی است |

---

## ۲. پیش‌نیازهای الزامی پیش از هرگونه استقرار پروداکشن

1. **اجرای ترتیبی مهاجرت‌ها در Supabase Staging SQL Editor:**
   - اجرای `supabase/migrations/202611300001` تا `202611300015` (به‌ویژه `0014` و `0015` برای ماتریس RBAC سطح دیتابیس و جدول `holoo_apex_enrollment_grants` با `grant_kind` و `expected_device_id`).
2. **راه‌اندازی امن اولیه مدیر (Out-of-Band First-Admin Bootstrap) در Staging:**
   - فراخوانی `public.holoo_provision_workspace_bootstrap_grant(...)` از طریق کانال امن `service_role` / SQL Editor برای صدور توکن یک‌بارمصرف متصل به `expected_device_id` دستگاه مدیر (`مهران`).
3. **استقرار Staging برای Cloudflare Worker و اجرای تست زنده منفی RBAC:**
   - بررسی واقعی HTTP 403 برای درخواست‌های غیرمجاز `store_clerk` و `accountant` روی کلکسیون‌ها و مسیرهای حساس، و بررسی خطای `403 SHARED_BOOTSTRAP_SECRET_DISABLED`.
4. **اجرای تست زنده ۳ دستگاه فیزیکی و QA بصری واقعی:**
   - ارتقای هم‌زمان هر ۳ دستگاه به پروتکل P2P Mesh v3، تست کامل آفلاین/آنلاین/تعارض/بازیابی، استفاده از `base: '/'` در Cloudflare Pages و `base: '/Billion.co/'` در سایر Buildها (طبق `vite.config.ts` فعلی)، سپس اجرای E2E سه دستگاه و تأیید نصب/آفلاین PWA روی دستگاه واقعی.


> **یادداشت تکمیلی ممیزی — 2026-12-15 (شاخه آزمایشی):**
> - **Cloudflare Pages Preview:** کامیت `83ed674f419c8fe499d25f607871f3b437d0ab35` با هر پنج مرحله `queued / initialize / clone_repo / build / deploy` موفق منتشر شد. URL مستقیم: `https://8a175e33.billion-stable-pwa-preview.pages.dev`؛ alias شاخه: `https://feature-pwa-preview-polish.billion-stable-pwa-preview.pages.dev`. این نتیجه فقط موفقیت Build/Deploy را ثابت می‌کند.
> - **GitHub Actions روی همان کامیت:** هر دو اجرای `CI` و `Preview Branch Verification` با نتیجه `action_required` بسته شدند و job قابل ارزیابی برنگرداندند؛ بنابراین برای این کامیت هیچ PASS جدیدی به CI نسبت داده نمی‌شود.
> - **علت وضعیت بصری Eco در Chromium راه‌دور:** مسیر کد در `src/lib/smartMotion.ts` شناسایی شد. در حالت `auto`، مقدار `navigator.deviceMemory <= 2` به‌تنهایی tier پیشنهادی `eco` را فعال می‌کند؛ `src/components/AppearanceStudioPopover.tsx` نیز برای tier برابر `eco` مقدار Blur را صفر می‌کند. محیط Chromium راه‌دور در اجرای قبلی `deviceMemory=2GB` و `hardwareConcurrency=4` گزارش کرده بود؛ بنابراین خاموش‌بودن Blur با سیاست فعلی تطبیق دارد و به‌تنهایی نشانه خرابی CSS یا تنظیم ذخیره‌شده کاربر نیست. تنظیم آستانه تغییر داده نشد، چون ممکن است دستگاه واقعی ۲GB را بی‌دلیل از حالت کم‌مصرف خارج کند.
> - **محدودیت شواهد:** اجرای مرورگر راه‌دور، نصب PWA، فعال‌ماندن Service Worker و رفتار آفلاین روی گوشی واقعی را اثبات نمی‌کند. وضعیت Production همچنان `NOT PRODUCTION READY` است.
