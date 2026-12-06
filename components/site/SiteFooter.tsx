import Link from "next/link";
import { SITE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-in">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true" />
          <div>
            <b>{SITE.name}</b>
            <p>{SITE.tagline}</p>
          </div>
        </div>

        <nav className="footer-links" aria-label="پیوندهای پابرگ">
          {SITE.nav.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="footer-contact">
          <span>تماس با ستاد برگزاری</span>
          <a href={`tel:${SITE.phone}`} className="footer-phone" dir="ltr">{SITE.phone}</a>
          <a href={SITE.mapUrl} target="_blank" rel="noreferrer">مسیریابی مسجد</a>
        </div>
      </div>
      <div className="footer-base">
        <span>© ۱۴۰۵ {SITE.name}</span>
        <Link href="/admin">ورود مدیر</Link>
      </div>
    </footer>
  );
}
