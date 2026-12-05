import { isAdmin } from "@/lib/auth";
import { listRecords } from "@/lib/store";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";
export const metadata = { title: "پنل مدیریت ثبت‌نام | اعتکاف ۱۴۰۵" };

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!(await isAdmin())) {
    const { error } = await searchParams;
    return (
      <main className="admin-login">
        <div className="login-card">
          <span className="brand-mark" aria-hidden="true" />
          <p className="kicker">ستاد برگزاری اعتکاف ۱۴۰۵</p>
          <h1>دفتر ثبت‌نام</h1>
          <p className="lead">برای دیدن ثبت‌نام‌ها، رسیدها و خروجی CSV وارد شوید.</p>
          <form method="post" action="/api/admin/login">
            <div className={`field ${error ? "bad" : ""}`}>
              <label className="lbl" htmlFor="password">رمز عبور</label>
              <input id="password" type="password" name="password" className="ltr" autoFocus autoComplete="current-password" required />
            </div>
            {error && <div className="formerr">رمز عبور درست نیست.</div>}
            <button className="btn big">ورود به دفتر</button>
          </form>
          <a className="back-link" href="/">بازگشت به فرم ثبت‌نام</a>
        </div>
      </main>
    );
  }

  const recs = await listRecords();
  return (
    <>
      <header className="admin-head">
        <div className="admin-head-in">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <div>
              <p className="kicker">مسجد خامس آل عبا علیهم السلام</p>
              <h1>دفتر ثبت‌نام اعتکاف <span>۱۴۰۵</span></h1>
            </div>
          </div>
          <nav className="head-actions" aria-label="دسترسی‌های مدیر">
            <a className="head-link" href="/">فرم ثبت‌نام</a>
            <form method="post" action="/api/admin/logout"><button className="head-link">خروج</button></form>
          </nav>
        </div>
      </header>
      <main className="admin-shell">
        <AdminDashboard recs={recs} />
      </main>
    </>
  );
}
