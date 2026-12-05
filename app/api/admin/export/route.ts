import { isAdmin } from "@/lib/auth";
import { listRecords } from "@/lib/store";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const q = (s: string) => `"${String(s).replace(/"/g, '""')}"`;
export async function GET() {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const rows = [["کد", "زمان ثبت", "والد", "نام", "تاریخ تولد", "نام پدر", "شماره تماس", "نسبت", "مبلغ کل (تومان)", "رسید"]];
  for (const r of (await listRecords()).reverse()) {
    rows.push([r.id, r.createdAt, r.role === "father" ? "پدر" : "مادر", r.parent.fullName, r.parent.birthDate, r.parent.fatherName, r.parent.phone, "والد", String(r.total), r.receipt]);
    for (const c of r.companions) rows.push([r.id, r.createdAt, "", c.fullName, c.birthDate, c.fatherName, c.phone, c.relation, "", ""]);
  }
  const csv = "\uFEFF" + rows.map((r) => r.map(q).join(",")).join("\r\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="etekaf-registrations.csv"' } });
}
