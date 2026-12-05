"use client";
import { useMemo, useState } from "react";
import type { Record_ } from "@/lib/store";
import { formatToman, toEn, toFa } from "@/lib/validate";

type Sort = "new" | "old" | "amount";
const norm = (s: string) => toEn(s).replace(/\s+/g, " ").trim().toLowerCase();
const when = (iso: string) =>
  new Date(iso).toLocaleString("fa-IR", { dateStyle: "medium", timeStyle: "short" });

export default function AdminDashboard({ recs }: { recs: Record_[] }) {
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"" | "father" | "mother">("");
  const [sort, setSort] = useState<Sort>("new");

  const people = recs.reduce((a, r) => a + 1 + r.companions.length, 0);
  const money = recs.reduce((a, r) => a + r.total, 0);

  const rows = useMemo(() => {
    const needle = norm(q);
    let list = recs.filter((r) => {
      if (role && r.role !== role) return false;
      if (!needle) return true;
      return [r.parent.fullName, r.parent.fatherName, r.parent.phone, r.id, ...r.companions.flatMap((c) => [c.fullName, c.phone])]
        .some((s) => norm(s).includes(needle));
    });
    if (sort === "old") list = [...list].reverse();
    if (sort === "amount") list = [...list].sort((a, b) => b.total - a.total);
    return list;
  }, [recs, q, role, sort]);

  return (
    <div className="admin-body">
      <section className="stats" aria-label="خلاصه ثبت‌نام‌ها">
        <div><span>خانواده</span><b>{toFa(recs.length)}</b></div>
        <div><span>نفرات</span><b>{toFa(people)}</b></div>
        <div className="wide"><span>مبلغ ثبت‌شده</span><b>{formatToman(money)} <small>تومان</small></b></div>
      </section>

      <div className="toolbar">
        <label className="search">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جست‌وجوی نام، شماره تماس، کد ثبت…"
            aria-label="جست‌وجو در ثبت‌نام‌ها"
          />
        </label>
        <div className="seg" role="group" aria-label="فیلتر نقش والد">
          {([["", "همه"], ["father", "پدر"], ["mother", "مادر"]] as const).map(([v, t]) => (
            <button key={v} type="button" className={role === v ? "on" : ""} onClick={() => setRole(v)}>{t}</button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="ترتیب نمایش">
          <option value="new">تازه‌ترین</option>
          <option value="old">قدیمی‌ترین</option>
          <option value="amount">بیشترین مبلغ</option>
        </select>
        <a className="btn ghost sm" href="/api/admin/export">دانلود CSV</a>
      </div>

      <p className="result-count" aria-live="polite">
        {toFa(rows.length)} خانواده از {toFa(recs.length)} نمایش داده می‌شود.
      </p>

      <div className="ledger">
        {rows.map((r) => (
          <details className="reg" key={r.id}>
            <summary>
              <span className="who">
                <b>{r.parent.fullName}</b>
                <small>{r.role === "father" ? "پدر" : "مادر"} · <span dir="ltr">{r.parent.phone}</span></small>
              </span>
              <span className="people">
                {toFa(1 + r.companions.length)} نفر
                <small>{toFa(r.companions.length)} همراه</small>
              </span>
              <span className="amount">
                {formatToman(r.total)}
                <small>تومان</small>
              </span>
              <span className="date" suppressHydrationWarning>{when(r.createdAt)}</span>
              <span className="chev" aria-hidden="true">⌄</span>
            </summary>
            <div className="reg-body">
              <div className="details">
                <div><span>تاریخ تولد</span><b>{toFa(r.parent.birthDate)}</b></div>
                <div><span>نام پدر</span><b>{r.parent.fatherName}</b></div>
                <div><span>کد ثبت</span><b dir="ltr" className="code">{r.id.slice(0, 8)}</b></div>
                <a className="btn ghost sm" href={`/api/admin/file/${r.receipt}`} target="_blank" rel="noreferrer">مشاهده رسید</a>
              </div>
              {r.companions.length > 0 && (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr><th>همراه</th><th>تاریخ تولد</th><th>نام پدر</th><th>شماره تماس</th><th>نسبت</th></tr>
                    </thead>
                    <tbody>
                      {r.companions.map((c, i) => (
                        <tr key={i}>
                          <td>{c.fullName}</td>
                          <td>{toFa(c.birthDate)}</td>
                          <td>{c.fatherName}</td>
                          <td dir="ltr">{c.phone}</td>
                          <td>{c.relation}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>

      {!rows.length && (
        <div className="empty">
          <b>{recs.length ? "موردی با این جست‌وجو پیدا نشد." : "هنوز ثبت‌نامی انجام نشده است."}</b>
          <span>{recs.length ? "عبارت جست‌وجو یا فیلتر را تغییر دهید." : "پس از ثبت اولین خانواده، اینجا نمایش داده می‌شود."}</span>
        </div>
      )}
    </div>
  );
}
