# فاميليا

موقع ألعاب العائلة. هذا الريبو فيه هوية الموقع بس، والألعاب والسيرفر في `AKhWorkshop/websiteGames-Common`.

| الملف | وش هو |
| --- | --- |
| `site.json` | الاسم والعبارات والألوان |
| `logo.svg` و`logo-dark.svg` و`public/brand/` | الشعار وأيقونة المتصفح |
| `public/` | ملفات تخص هذا الموقع، وتغلب المشترك لو تشابه الاسم |
| `games.json` | رقم نسخة الألعاب المستخدمة |
| `wrangler.toml` | إعدادات Cloudflare |

في Cloudflare يحتاج الـWorker متغيّر `ADMIN_PASS` نوعه **Secret**: كلمة مرور حساب `admin`.

للتجربة على الجهاز: خل مجلد `websiteGames-Common` جنب هذا المجلد، وشغّل `npx wrangler dev`.
