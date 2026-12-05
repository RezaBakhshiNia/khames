import { passwordOk, makeToken } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(req: Request) {
  const f = await req.formData();
  if (!passwordOk(String(f.get("password") || ""))) {
    return new Response(null, { status: 303, headers: { Location: "/admin?error=1" } });
  }
  const secure = req.headers.get("x-forwarded-proto") === "https" ? "; Secure" : "";
  return new Response(null, {
    status: 303,
    headers: { Location: "/admin", "Set-Cookie": `admin=${makeToken()}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200${secure}` },
  });
}
