import Link from "next/link";
import { SITE } from "@/lib/site";
import { PRICE_PER_PERSON } from "@/lib/config";
import { formatToman } from "@/lib/validate";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="pattern-layer" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">اعتکاف ۱۴۰۵ · مسجد خامس آل عبا</p>
            <p className="hero-arabic font-quran" lang="ar">أَينَ الرَجَبيون</p>
            <h1 className="hero-title">سه شب انس با خدا، در خانه‌ی او</h1>
            <p className="hero-lead">
              مسجد خامس آل عبا علیهم السلام میزبان معتکفان ایام‌البیض ماه رجب است؛
              سه شب مناجات، قرآن و هم‌نشینی خانواده‌ها.
            </p>
            <div className="hero-actions">
              <Link className="btn gold" href="/register">ثبت‌نام اعتکاف</Link>
              <Link className="btn ghost-light" href="/events">دیدن برنامه‌ها</Link>
            </div>
            <dl className="hero-facts">
              <div><dt>هزینه هر نفر</dt><dd>{formatToman(PRICE_PER_PERSON)} تومان</dd></div>
              <div><dt>همراهان</dt><dd>۱ تا ۸ نفر</dd></div>
              <div><dt>سن همراه</dt><dd>۶ سال به بالا</dd></div>
            </dl>
          </div>

          <div className="hero-media">
            <div className="arch-frame">
              <img src="/images/welcome.jpg" alt="مسجد خامس آل عبا" />
            </div>
            <span className="hero-seal">۱۴۰۵</span>
          </div>
        </div>
      </section>

      <section className="ayah-band" aria-label="آیه‌ی اعتکاف">
        <div className="container ayah-inner">
          <p className="ayah-arabic font-quran" lang="ar">{SITE.ayah.arabic}</p>
          <p className="ayah-translation">{SITE.ayah.translation}</p>
          <span className="ayah-ref">{SITE.ayah.reference}</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>برنامه‌های پیشِ رو</h2>
            <Link href="/events" className="text-link">همه‌ی برنامه‌ها</Link>
          </div>
          <div className="program-grid">
            {SITE.programs.map((p) => (
              <article className="program-card" key={p.title}>
                <span className="program-status">{p.status}</span>
                <h3>{p.title}</h3>
                <p className="program-when">{p.when}</p>
                <p>{p.text}</p>
                {"href" in p && p.href ? <Link href={p.href} className="text-link">جزئیات و ثبت‌نام</Link> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-panel">
          <div>
            <p className="cta-kicker">ثبت‌نام آنلاین</p>
            <h2>جای خود را در این سه شب نورانی رزرو کنید</h2>
            <p>ثبت‌نام خانوادگی؛ والد به همراه ۱ تا ۸ فرزند ۶ سال به بالا.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn gold" href="/register">شروع ثبت‌نام</Link>
            <span>هزینه هر نفر: {formatToman(PRICE_PER_PERSON)} تومان</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-strip">
          <div>
            <h2>درباره‌ی مسجد</h2>
            <p>{SITE.name}، پایگاهی برای عبادت، آموزش معارف اهل بیت و گردهم‌آمدن اهالی محله است. در ایام رجب، درهای مسجد برای معتکفان و خانواده‌های آن‌ها باز است.</p>
            <Link href="/about" className="text-link">بیشتر بدانید</Link>
          </div>
          <div className="contact-tile">
            <span>تماس و هماهنگی</span>
            <a href={`tel:${SITE.phone}`} dir="ltr">{SITE.phone}</a>
            <Link href="/contact">اطلاعات تماس و مسیر</Link>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "PlaceOfWorship", name: SITE.name, telephone: SITE.phone, address: SITE.address }) }}
      />
    </>
  );
}
