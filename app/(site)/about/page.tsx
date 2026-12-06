import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = { title: "درباره مسجد" };

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <div className="pattern-layer" aria-hidden="true" />
        <div className="container">
          <p className="hero-kicker">درباره ما</p>
          <h1 className="page-title">{SITE.name}</h1>
          <p className="page-lead">{SITE.tagline}؛ پایگاهی برای عبادت، آموزش و خدمت به اهالی محله.</p>
        </div>
      </header>

      <section className="section">
        <div className="container prose">
          <h2>یک خانه برای همه</h2>
          <p>
            مسجد خامس آل عبا علیهم السلام در طول سال میزبان نمازهای جماعت، جلسات معارف اهل بیت،
            برنامه‌های مناسبتی و گردهم‌آیی‌های محله است. در ایام رجب، این مسجد میزبان معتکفان
            و خانواده‌های آن‌هاست.
          </p>
          <p>
            ثبت‌نام اعتکاف به صورت آنلاین انجام می‌شود و ظرفیت محدود است. برای هماهنگی و
            اطلاعات بیشتر با ستاد برگزاری تماس بگیرید.
          </p>
          <div className="value-grid">
            <div className="value-item"><h3>عبادت</h3><p>نماز، دعا و مناجات در فضایی آرام و معنوی.</p></div>
            <div className="value-item"><h3>معرفت</h3><p>جلسات قرآن و معارف اهل بیت برای همه‌ی سنین.</p></div>
            <div className="value-item"><h3>خدمت</h3><p>همراهی اهالی محله در مناسبت‌ها و برنامه‌های خیر.</p></div>
          </div>
          <Link className="btn" href="/contact">تماس با ما</Link>
        </div>
      </section>
    </>
  );
}
