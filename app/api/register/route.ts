import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { addRecord, UPLOAD_DIR } from "@/lib/store";
import { validPayload, Payload } from "@/lib/validate";
import { MAX_FILE_SIZE, PRICE_PER_PERSON } from "@/lib/config";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 15;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    "local";
  if (limited(ip))
    return NextResponse.json(
      { error: "تعداد درخواست‌ها زیاد است؛ کمی بعد دوباره تلاش کنید." },
      { status: 429 },
    );

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "درخواست نامعتبر است." },
      { status: 400 },
    );
  }

  let data: Payload;
  try {
    data = JSON.parse(String(form.get("data")));
  } catch {
    return NextResponse.json(
      { error: "اطلاعات نامعتبر است." },
      { status: 400 },
    );
  }
  const err = validPayload(data);
  if (err) return NextResponse.json({ error: err }, { status: 400 });

  const file = form.get("receipt");
  if (!(file instanceof File) || file.size === 0)
    return NextResponse.json(
      { error: "تصویر رسید را بارگذاری کنید." },
      { status: 400 },
    );
  if (file.size > MAX_FILE_SIZE)
    return NextResponse.json(
      { error: "حجم فایل بیش از ۵ مگابایت است." },
      { status: 400 },
    );
  const ext = EXT[file.type];
  if (!ext)
    return NextResponse.json(
      { error: "فقط تصویر (JPG/PNG/WebP) یا PDF مجاز است." },
      { status: 400 },
    );

  const id = crypto.randomUUID();
  const name = `${id}.${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(
    path.join(/* turbopackIgnore: true */ UPLOAD_DIR, name),
    Buffer.from(await file.arrayBuffer()),
  );

  const clean = (s: string) => s.trim().slice(0, 120);
  const p = (x: any) => ({
    fullName: clean(x.fullName),
    birthDate: clean(x.birthDate),
    fatherName: clean(x.fatherName),
    phone: clean(x.phone),
  });
  await addRecord({
    id,
    createdAt: new Date().toISOString(),
    receipt: name,
    role: data.role,
    parent: p(data.parent),
    companions: data.companions.map((c) => ({ ...p(c), relation: c.relation })),
    total: (1 + data.companions.length) * PRICE_PER_PERSON,
  });
  return NextResponse.json({ ok: true, id });
}
