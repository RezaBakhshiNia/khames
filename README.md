# وب‌سایت مسجد خامس آل عبا و ثبت‌نام اعتکاف (Next.js 16)

## اجرا
    npm install
    cp .env.example .env.local     # ADMIN_PASSWORD، SESSION_SECRET و NEXT_PUBLIC_SITE_URL را عوض کنید
    npm run build
    npm start                      # http://localhost:8585

نیازمندی: Node.js نسخه ۲۰.۹ یا بالاتر.

- صفحات سایت: `/` خانه، `/register` ثبت‌نام، `/events` برنامه‌ها، `/about` درباره مسجد، `/contact` تماس.
- محتوای سایت (نام، تلفن، نشانی، برنامه‌ها و آیه) در `lib/site.ts` ویرایش می‌شود.
- دیزاین‌سیستم و توکن‌ها: `docs/design-system.md`، `app/styles/tokens.css` و `app/styles/site.css`.
- فونت عربی/قرآن `me_quran` در `app/fonts/` و با کلاس `.font-quran` استفاده می‌شود.
- هر ثبت‌نام شامل والد و حداقل ۱ و حداکثر ۸ همراه است؛ سن همراهان باید ۶ سال یا بیشتر باشد.
- پنل مدیریت: `/admin` (جست‌وجو و فیلتر، جزئیات خانواده و رسید، آمار و خروجی CSV).
- داده‌ها در `data/` ذخیره می‌شوند؛ از آن بکاپ بگیرید. این پوشه و `.env.local` در گیت نیستند.
- تصویر هیرو: `public/images/welcome.jpg`.

## اجرای پایدار (همیشه روشن)
    npm i -g pm2
    npm run build
    pm2 start ecosystem.config.js
    pm2 save && pm2 startup        # دستوری که چاپ می‌کند را اجرا کنید

بعد از هر آپدیت: `npm install && npm run build && pm2 restart etekaf`

## اکسپوز با Cloudflare Tunnel

برنامه روی `127.0.0.1:8585` گوش می‌دهد و Cloudflare Tunnel آن را به اینترنت وصل می‌کند؛
بنابراین نیازی به باز کردن پورت روی مودم/فایروال نیست.

### ۱) نصب cloudflared
    curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o /tmp/cloudflared
    sudo install -m 755 /tmp/cloudflared /usr/local/bin/cloudflared
    cloudflared --version

### ۲) تست سریع بدون دامنه (رایگان)
    cloudflared tunnel --url http://127.0.0.1:8585

یک آدرس موقت `https://....trycloudflare.com` چاپ می‌شود. این روش برای تست است و با هر بار اجرا آدرس عوض می‌شود.

> پورت 8585 فقط داخلی است؛ Cloudflare آدرس عمومی را روی HTTPS (پورت 443) ارائه می‌دهد.

### ۳) تانل دائمی با دامنه (روی Cloudflare)
    cloudflared tunnel login
    cloudflared tunnel create etekaf
    cloudflared tunnel route dns etekaf etekaf.example.com

فایل `deploy/cloudflared.yml.example` را به `~/.cloudflared/config.yml` کپی کنید،
`<TUNNEL-ID>` و دامنه را جایگزین کنید، سپس:

    sudo mkdir -p /etc/cloudflared
    sudo cp ~/.cloudflared/config.yml /etc/cloudflared/config.yml
    sudo cloudflared service install
    sudo systemctl enable --now cloudflared

دستور `cloudflared tunnel list` تانل‌ها را نشان می‌دهد.

## گزینه‌های میزبانی رایگان
- **همین روش (Cloudflare Tunnel روی سیستم/سرور خودتان):** رایگان و بهترین گزینه برای این پروژه، چون رسیدها و داده‌ها روی دیسک ذخیره می‌شوند.
- **Oracle Cloud Always Free:** یک VM رایگان دائمی برای اجرای `pm2` و همین تانل. مناسب اگر سیستم شخصی همیشه روشن نیست.
- **Vercel / Render / Netlify:** برای این پروژه بدون تغییر مناسب نیستند؛ فایل‌سیستم دائمی ندارند و باید رسیدها را به R2/S3 و داده‌ها را به دیتابیس منتقل کنید.

> ⚠️ قبل از عمومی کردن سایت، `ADMIN_PASSWORD` و `SESSION_SECRET` را در `.env.local` حتماً عوض کنید.
