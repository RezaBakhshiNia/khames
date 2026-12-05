import { MAX_COMPANIONS, MIN_CHILD_AGE, MIN_COMPANIONS } from "./config";

export type Role = "father" | "mother";
export type Person = { fullName: string; birthDate: string; fatherName: string; phone: string };
export type Companion = Person & { relation: string };
export type Payload = { role: Role; parent: Person; companions: Companion[] };

const FA = "۰۱۲۳۴۵۶۷۸۹", AR = "٠١٢٣٤٥٦٧٨٩";
export const toEn = (s: string) =>
  s.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d))).replace(/[٠-٩]/g, (d) => String(AR.indexOf(d)));
export const toFa = (n: number | string) => String(n).replace(/\d/g, (d) => FA[+d]);
export const formatToman = (n: number) => toFa(n.toLocaleString("en-US")) .replace(/,/g, "٬");

export const relationFor = (role: Role) => (role === "father" ? "فرزند پسر" : "فرزند دختر");

export function validPerson(p: Person): Record<string, string> {
  const e: Record<string, string> = {};
  if (p.fullName.trim().length < 3 || !p.fullName.trim().includes(" ")) e.fullName = "نام و نام خانوادگی را کامل وارد کنید.";
  if (!/^\d{4}\/\d{2}\/\d{2}$/.test(toEn(p.birthDate))) e.birthDate = "تاریخ تولد را کامل انتخاب کنید.";
  if (p.fatherName.trim().length < 2) e.fatherName = "نام پدر را وارد کنید.";
  if (!/^09\d{9}$/.test(toEn(p.phone).replace(/\s|-/g, ""))) e.phone = "شماره تماس معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).";
  return e;
}

/** سن به سال شمسی؛ ورودی مثل «1399/09/14» */
export function ageInYears(birthDate: string): number {
  const [y, m, d] = toEn(birthDate).split("/").map(Number);
  if (!y || !m || !d) return NaN;
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const [ty, tm, td] = [get("year"), get("month"), get("day")];
  let age = ty - y;
  if (tm < m || (tm === m && td < d)) age--;
  return age;
}

export function validCompanion(c: Companion): Record<string, string> {
  const e = validPerson(c);
  if (!e.birthDate && ageInYears(c.birthDate) < MIN_CHILD_AGE)
    e.birthDate = `سن فرزند باید حداقل ${toFa(MIN_CHILD_AGE)} سال باشد.`;
  return e;
}

export function validPayload(d: Payload): string | null {
  if (d.role !== "father" && d.role !== "mother") return "نقش والد مشخص نشده است.";
  if (Object.keys(validPerson(d.parent)).length) return "اطلاعات والد ناقص است.";
  if (!Array.isArray(d.companions) || d.companions.length < MIN_COMPANIONS || d.companions.length > MAX_COMPANIONS) return "تعداد همراهان نامعتبر است.";
  for (const c of d.companions) {
    if (Object.keys(validCompanion(c)).length) return "اطلاعات یکی از همراهان ناقص است یا سن او کمتر از حد مجاز است.";
    if (c.relation !== relationFor(d.role)) return "نسبت همراه نامعتبر است.";
  }
  return null;
}
