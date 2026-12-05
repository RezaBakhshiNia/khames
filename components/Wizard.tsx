"use client";
import { useEffect, useState } from "react";
import PersonFields from "./PersonFields";
import CardNumber from "./CardNumber";
import { Companion, Person, Role, formatToman, relationFor, toFa, validCompanion, validPerson } from "@/lib/validate";
import { CARD_NUMBER, MAX_COMPANIONS, MAX_FILE_SIZE, MIN_CHILD_AGE, MIN_COMPANIONS, PRICE_PER_PERSON, WELCOME_IMAGE } from "@/lib/config";

const empty = (): Person => ({ fullName: "", birthDate: "//", fatherName: "", phone: "" });
const STEPS = ["مشخصات والد", "همراهان", "رسید پرداخت"];
const STORE_KEY = "etekaf-wizard-v1";

const asPerson = (x: any): Person => ({
  fullName: String(x?.fullName ?? ""),
  birthDate: String(x?.birthDate ?? "//"),
  fatherName: String(x?.fatherName ?? ""),
  phone: String(x?.phone ?? ""),
});

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    const stage = Number(s?.stage);
    if (!(stage >= 1 && stage <= 3)) return null;
    const companions: Companion[] = Array.isArray(s?.companions)
      ? s.companions.slice(0, MAX_COMPANIONS).map((c: any) => ({ ...asPerson(c), relation: String(c?.relation ?? "") }))
      : [];
    const count = Number(s?.count);
    return {
      stage,
      role: (s?.role === "father" || s?.role === "mother" ? s.role : "") as Role | "",
      parent: asPerson(s?.parent),
      count: Number.isInteger(count) && count >= MIN_COMPANIONS && count <= MAX_COMPANIONS ? count : companions.length || null,
      companions,
    };
  } catch {
    return null;
  }
}

export default function Wizard() {
  const [stage, setStage] = useState(0); // 0 welcome, 1..3 steps, 4 thanks
  const [role, setRole] = useState<Role | "">("");
  const [parent, setParent] = useState<Person>(empty());
  const [count, setCount] = useState<number | null>(null);
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [cErrs, setCErrs] = useState<Record<number, Record<string, string>>>({});
  const [formErr, setFormErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    const s = loadSaved();
    if (s) {
      setStage(s.stage);
      setRole(s.role);
      setParent(s.parent);
      setCount(s.count);
      setCompanions(s.companions);
      setRestored(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (stage >= 1 && stage <= 3) {
        localStorage.setItem(STORE_KEY, JSON.stringify({ stage, role, parent, count, companions }));
      } else {
        localStorage.removeItem(STORE_KEY);
      }
    } catch {}
  }, [ready, stage, role, parent, count, companions]);

  const go = (n: number) => { setStage(n); setFormErr(""); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const chooseRole = (r: Role) => {
    setRole(r);
    setCompanions((cs) => cs.map((c) => ({ ...c, relation: relationFor(r) })));
  };
  const chooseCount = (n: number) => {
    setCount(n);
    setCompanions((cs) => Array.from({ length: n }, (_, i) => cs[i] ?? { ...empty(), relation: role ? relationFor(role) : "" }));
    setCErrs({});
  };

  const next1 = () => {
    const e = validPerson(parent);
    if (!role) e.role = "لطفاً مشخص کنید پدر هستید یا مادر.";
    setErrs(e);
    if (Object.keys(e).length) return;
    go(2);
  };
  const next2 = () => {
    if (count === null) { setFormErr(`لطفاً تعداد همراهان را انتخاب کنید (حداقل ${toFa(MIN_COMPANIONS)} نفر).`); return; }
    const all: Record<number, Record<string, string>> = {};
    companions.forEach((c, i) => { const e = validCompanion(c); if (Object.keys(e).length) all[i] = e; });
    setCErrs(all);
    if (Object.keys(all).length) { setFormErr("لطفاً موارد مشخص‌شده را تکمیل کنید."); return; }
    go(3);
  };

  const onFile = (f: File | null) => {
    setFormErr("");
    if (!f) return;
    if (!/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(f.type)) { setFormErr("فقط تصویر (JPG/PNG/WebP) یا PDF مجاز است."); return; }
    if (f.size > MAX_FILE_SIZE) { setFormErr("حجم فایل نباید بیش از ۵ مگابایت باشد."); return; }
    setFile(f);
    setPreview(f.type.startsWith("image/") ? URL.createObjectURL(f) : null);
  };

  const submit = async () => {
    if (!file) { setFormErr("بارگذاری تصویر رسید پرداخت الزامی است."); return; }
    setBusy(true); setFormErr("");
    try {
      const fd = new FormData();
      fd.set("data", JSON.stringify({ role, parent, companions }));
      fd.set("receipt", file);
      const res = await fetch("/api/register", { method: "POST", body: fd });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "ثبت‌نام انجام نشد.");
      go(4);
    } catch (e: any) {
      setFormErr(e.message || "خطا در ارتباط با سرور؛ دوباره تلاش کنید.");
    } finally { setBusy(false); }
  };

  const total = (1 + companions.length) * PRICE_PER_PERSON;

  const Stepper = () => (
    <div className="stepper">
      {STEPS.map((s, i) => (
        <div key={s} className={`dot ${stage === i + 1 ? "on" : stage > i + 1 ? "done" : ""}`}>
          <i>{stage > i + 1 ? "✓" : toFa(i + 1)}</i>{s}
        </div>
      ))}
    </div>
  );

  if (!ready) {
    return (
      <main className="shell">
        <div className="card boot" role="status">در حال بازیابی ثبت‌نام…</div>
      </main>
    );
  }

  return (
    <main className="shell">
      <div className="card">
        {restored && stage >= 1 && stage <= 3 && (
          <div className="resume" role="status">ادامه ثبت‌نام شما بازیابی شد؛ از همان مرحله ادامه دهید.</div>
        )}
        {stage === 0 && (
          <section className="welcome">
            <div className="hero-img">
              {imgOk ? (
                <img src={WELCOME_IMAGE} alt="مراسم اعتکاف" onError={() => setImgOk(false)} />
              ) : (
                <div className="ph"><b>🕌</b>محل قرارگیری تصویر خوش‌آمدگویی<br /><small>public/images/welcome.jpg</small></div>
              )}
            </div>
            <p className="title">📿 أَینَ الرَجَبیون...📿</p>
            <p className="sub">آغاز ثبت‌نام مراسم معنوی اعتکاف ۱۴۰۵ - مسجد خامس آل عبا علیهم السلام؛</p>
            <p>فرصت مناجات و بندگی در شب‌های ایام‌البیض ماه پر فضیلت رجب</p>
            <p><b>برگزاری مراسم ام‌داوود</b></p>
            <div className="price">هزینه ثبت‌نام برای هر نفر: <span>۲ میلیون و ۸۰۰ هزار تومان</span> می‌باشد.</div>
            <p className="notice">❗️ (ثبت‌نام تنها به صورت اینترنتی انجام خواهد شد و اولویت با افرادی است که سریع‌تر اقدام به ثبت‌نام نمایند)</p>
            <div className="contact">
              📞 هماهنگی و کسب اطلاعات بیشتر:<br />
              آقای سید سجاد ایران پور: <a href="tel:09147049623">09147049623</a><br />
              ستاد برگزاری #اعتکاف مسجد خامس آل عبا علیهم السلام<br /><br />
              حاج آقا رنجبری مسجد خامس آل عبا: <CardNumber value={CARD_NUMBER} />
            </div>
            <button className="btn big" onClick={() => go(1)}>شروع ثبت‌نام</button>
          </section>
        )}

        {stage === 1 && (
          <section>
            <Stepper />
            <h2 className="q">مرحله ۱ – مشخصات والد</h2>
            <div className={`field ${errs.role ? "bad" : ""}`}>
              <label className="lbl">شما پدر هستید یا مادر؟<span className="req">*</span></label>
              <div className="choice">
                {([["father", "پدر"], ["mother", "مادر"]] as const).map(([v, t]) => (
                  <label key={v} className={role === v ? "sel" : ""}>
                    <input type="radio" name="role" checked={role === v} onChange={() => chooseRole(v)} />{t}
                  </label>
                ))}
              </div>
              {errs.role && <div className="err">{errs.role}</div>}
            </div>
            <PersonFields value={parent} onChange={setParent} errors={errs} />
            <div className="nav"><button className="btn ghost" onClick={() => go(0)}>بازگشت</button><button className="btn" onClick={next1}>مرحله بعد</button></div>
          </section>
        )}

        {stage === 2 && (
          <section>
            <Stepper />
            <h2 className="q">مرحله ۲ – افزودن همراهان</h2>
            <div className="field">
              <label className="lbl">چند نفر همراه (فرزند) می‌خواهید ثبت‌نام کنید؟<span className="req">*</span></label>
              <div className="count">
                {Array.from({ length: MAX_COMPANIONS - MIN_COMPANIONS + 1 }, (_, i) => MIN_COMPANIONS + i).map((n) => (
                  <button key={n} type="button" className={count === n ? "sel" : ""} onClick={() => chooseCount(n)}>{toFa(n)}</button>
                ))}
              </div>
              {count !== null && (
                <div className="sum">
                  تعداد کل افراد: <b>{toFa(1 + count)} نفر</b> — مبلغ قابل پرداخت: <b>{formatToman((1 + count) * PRICE_PER_PERSON)} تومان</b>
                </div>
              )}
            </div>
            {companions.map((c, i) => (
              <div className="group" key={i}>
                <h3>همراه {toFa(i + 1)}</h3>
                <PersonFields
                  nameLabel="نام و نام خانوادگی همراه"
                  birthHint={`ثبت‌نام فقط برای فرزندان ${toFa(MIN_CHILD_AGE)} سال به بالا`}
                  value={c}
                  errors={cErrs[i] || {}}
                  onChange={(p) => setCompanions((cs) => cs.map((x, j) => (j === i ? { ...x, ...p } : x)))}
                />
                <div className="field">
                  <label className="lbl">نسبت<span className="req">*</span></label>
                  <select value={c.relation} onChange={() => {}}>
                    <option value={relationFor(role as Role)}>{relationFor(role as Role)}</option>
                  </select>
                </div>
              </div>
            ))}
            {formErr && <div className="formerr">{formErr}</div>}
            <div className="nav"><button className="btn ghost" onClick={() => go(1)}>مرحله قبل</button><button className="btn" onClick={next2}>مرحله بعد</button></div>
          </section>
        )}

        {stage === 3 && (
          <section>
            <Stepper />
            <h2 className="q">مرحله ۳ – رسید پرداخت</h2>
            <div className="sum">
              <div>تعداد افراد: <b>{toFa(1 + companions.length)} نفر</b> — مبلغ قابل پرداخت: <b>{formatToman(total)} تومان</b></div>
              <div className="card-line">
                <span>شماره کارت</span>
                <CardNumber value={CARD_NUMBER} />
                <span className="card-owner">به نام حاج آقا رنجبری مسجد خامس آل عبا</span>
              </div>
            </div>
            <div className="field">
              <label className="lbl">لطفاً تصویر رسید پرداخت را آپلود کنید<span className="req">*</span></label>
              <label className="drop">
                <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
                {file ? (
                  <>
                    <span className="drop-icon ok" aria-hidden="true">✓</span>
                    <b className="file-name" dir="auto">{file.name}</b>
                    <span className="drop-hint">برای تغییر فایل، دوباره لمس کنید</span>
                  </>
                ) : (
                  <>
                    <span className="drop-icon" aria-hidden="true">📎</span>
                    <b>انتخاب تصویر رسید</b>
                    <span className="drop-hint">JPG / PNG / WebP یا PDF — حداکثر ۵ مگابایت</span>
                  </>
                )}
                {preview && <img className="drop-preview" src={preview} alt="پیش‌نمایش رسید" />}
              </label>
              {restored && !file && (
                <div className="hint">تصویر رسید پس از بستن مرورگر ذخیره نمی‌شود؛ لطفاً دوباره انتخاب کنید.</div>
              )}
            </div>
            {formErr && <div className="formerr">{formErr}</div>}
            <div className="nav">
              <button className="btn ghost" onClick={() => go(2)} disabled={busy}>مرحله قبل</button>
              <button className="btn" onClick={submit} disabled={busy}>{busy ? "در حال ارسال…" : "ثبت نهایی"}</button>
            </div>
          </section>
        )}

        {stage === 4 && (
          <section className="thanks">
            <div className="big">🌙</div>
            <h2 className="title">ثبت‌نام شما با موفقیت انجام شد</h2>
            <p>از اینکه در این مراسم معنوی همراه ما هستید سپاسگزاریم.<br />ان‌شاءالله خداوند متعال توفیق مناجات و بندگی در شب‌های ایام‌البیض ماه رجب را روزی همگان بفرماید.</p>
            <p className="sub">پس از بررسی رسید، ستاد برگزاری با شما هماهنگی خواهد کرد.<br />🤲 التماس دعا 🤲</p>
          </section>
        )}
      </div>
    </main>
  );
}
