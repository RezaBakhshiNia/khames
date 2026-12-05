"use client";
import { toFa, toEn } from "@/lib/validate";

const MONTHS = ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
const YEARS = Array.from({ length: 1405 - 1300 + 1 }, (_, i) => 1405 - i);

export default function DateSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [y = "", m = "", d = ""] = toEn(value).split("/");
  const set = (ny: string, nm: string, nd: string) => onChange(`${ny}/${nm}/${nd}`);
  const full = (s: string) => (s ? s.padStart(2, "0") : "");
  return (
    <div className="dates">
      <select aria-label="روز" value={d} onChange={(e) => set(y, m, e.target.value)}>
        <option value="">روز</option>
        {Array.from({ length: 31 }, (_, i) => full(String(i + 1))).map((x) => <option key={x} value={x}>{toFa(+x)}</option>)}
      </select>
      <select aria-label="ماه" value={m} onChange={(e) => set(y, e.target.value, d)}>
        <option value="">ماه</option>
        {MONTHS.map((n, i) => <option key={n} value={full(String(i + 1))}>{n}</option>)}
      </select>
      <select aria-label="سال" value={y} onChange={(e) => set(e.target.value, m, d)}>
        <option value="">سال</option>
        {YEARS.map((x) => <option key={x} value={String(x)}>{toFa(x)}</option>)}
      </select>
    </div>
  );
}
