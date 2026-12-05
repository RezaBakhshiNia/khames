import fs from "fs/promises";
import path from "path";
import { isAdmin } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/store";
export const runtime = "nodejs";
const TYPES: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", pdf: "application/pdf" };
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const { name } = await params;
  const m = /^[a-f0-9-]{36}\.(jpg|png|webp|pdf)$/.exec(name);
  if (!m) return new Response("Not found", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(UPLOAD_DIR, name));
    return new Response(buf, { headers: { "Content-Type": TYPES[m[1]], "Cache-Control": "private, no-store" } });
  } catch { return new Response("Not found", { status: 404 }); }
}
