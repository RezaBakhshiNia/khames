import Link from "next/link";
import { SITE } from "@/lib/site";
import { PRICE_PER_PERSON } from "@/lib/config";
import { formatToman } from "@/lib/validate";

export const metadata = { title: "برنامه‌ها" };

export default function EventsPage() {
  return (
    <>
      <header className="page-hero">
        <div className="pattern-layer" aria-hidden="true" />
        <div className="container">
          <p className="hero-kicker">تقویم مسجد</p>
          <h1 className="page-title">برنامه‌های پیشِ رو</h1>
          <p className="page-lead">مناسبت‌ها و برنامه‌های مذهبی مسجد خامس آل عبا علیهم السلام.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="program-list">
            {SITE.programs.map((p) => (
              <article className="program-row" key={p.title}>
                <div>
                  <span className="program-status">{p.status}</span>
                  <h2>{p.title}</h2>
                  <p className="program-when">{p.when}</p>
                  <p>{p.text}</p>
                </div>
                {("href" in p && p.href) ? (
                  <div className="program-action">
                    <span>{formatToman(PRICE_PER_PERSON)} تومان / نفر</span>
                    <Link className="btn gold" href={p.href}>ثبت‌نام</Link>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          <p className="page-note">برنامه‌ها ممکن است تغییر کنند؛ برای هماهنگی با ستاد برگزاری در تماس باشید.</p>
        </div>
      </section>
    </>
  );
}
