import crypto from "crypto";
import { cookies } from "next/headers";

const secret = () => process.env.SESSION_SECRET || "";
const sign = (v: string) => crypto.createHmac("sha256", secret()).update(v).digest("hex");

export function makeToken() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  return `${exp}.${sign(exp)}`;
}
export function checkToken(t?: string) {
  if (!t || !secret()) return false;
  const [exp, sig] = t.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}
export async function isAdmin() {
  return checkToken((await cookies()).get("admin")?.value);
}
export function passwordOk(p: string) {
  const real = process.env.ADMIN_PASSWORD || "";
  if (!real) return false;
  const a = crypto.createHash("sha256").update(p).digest();
  const b = crypto.createHash("sha256").update(real).digest();
  return crypto.timingSafeEqual(a, b);
}
