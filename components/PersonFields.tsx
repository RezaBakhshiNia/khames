"use client";
import DateSelect from "./DateSelect";
import { Person, toEn } from "@/lib/validate";

function F({ k, label, errors, children }: { k: string; label: string; errors: Record<string, string>; children: React.ReactNode }) {
  return (
    <div className={`field ${errors[k] ? "bad" : ""}`}>
      <label className="lbl">{label}<span className="req">*</span></label>
      {children}
      {errors[k] && <div className="err">{errors[k]}</div>}
    </div>
  );
}

export default function PersonFields({
  value, onChange, errors, nameLabel = "نام و نام خانوادگی", birthHint,
}: { value: Person; onChange: (p: Person) => void; errors: Record<string, string>; nameLabel?: string; birthHint?: string }) {
  const up = (k: keyof Person, v: string) => onChange({ ...value, [k]: v });
  return (
    <>
      <F k="fullName" label={nameLabel} errors={errors}>
        <input type="text" autoComplete="off" value={value.fullName} onChange={(e) => up("fullName", e.target.value)} placeholder="مثال: محمد رضایی" />
      </F>
      <F k="birthDate" label="تاریخ تولد (شمسی)" errors={errors}>
        <DateSelect value={value.birthDate} onChange={(v) => up("birthDate", v)} />
        {birthHint && !errors.birthDate && <div className="hint">{birthHint}</div>}
      </F>
      <div className="grid2">
        <F k="fatherName" label="نام پدر" errors={errors}>
          <input type="text" autoComplete="off" value={value.fatherName} onChange={(e) => up("fatherName", e.target.value)} />
        </F>
        <F k="phone" label="شماره تماس" errors={errors}>
          <input type="tel" inputMode="tel" className="ltr" autoComplete="off" placeholder="09123456789" value={value.phone} onChange={(e) => up("phone", toEn(e.target.value))} />
        </F>
      </div>
    </>
  );
}
