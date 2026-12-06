import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = { title: "تماس و مسیر" };

export default function ContactPage() {
  return (
    <>
      <header className="page-hero">
        <div className="pattern-layer" aria-hidden="true" />
        <div className="container">
          <p className="hero-kicker">در خدمت شما</p>
          <h1 className="page-title">تماس و مسیر</h1>
          <p className="page-lead">برای هماهنگی، سؤال یا همراهی در برنامه‌ها با ما در ارتباط باشید.</p>
        </div>
      </header>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            <h2>تماس تلفنی</h2>
            <p>ستاد برگزاری اعتکاف و برنامه‌های مسجد</p>
            <a className="contact-big" href={`tel:${SITE.phone}`} dir="ltr">{SITE.phone}</a>
            <p className="page-note">در ساعات اداری و پس از نمازهای جماعت پاسخگو هستیم.</p>
          </div>
          <div className="contact-card">
            <h2>نشانی</h2>
            <p>{SITE.address}</p>
            <a className="btn ghost" href={SITE.mapUrl} target="_blank" rel="noreferrer">مسیریابی در نقشه</a>
          </div>
          <div className="contact-card">
            <h2>ثبت‌نام اعتکاف</h2>
            <p>ثبت‌نام فقط به صورت آنلاین و با ظرفیت محدود انجام می‌شود.</p>
            <Link className="btn gold" href="/register">رفتن به فرم ثبت‌نام</Link>
          </div>
        </div>
      </section>
    </>
  );
}
