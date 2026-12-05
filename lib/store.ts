import fs from "fs/promises";
import path from "path";
import type { Payload } from "./validate";

export const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const FILE = path.join(DATA_DIR, "registrations.jsonl");

export type Record_ = Payload & { id: string; createdAt: string; receipt: string; total: number };

export async function addRecord(r: Record_) {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.appendFile(FILE, JSON.stringify(r) + "\n", "utf8");
}
export async function listRecords(): Promise<Record_[]> {
  try {
    const t = await fs.readFile(FILE, "utf8");
    return t.split("\n").filter(Boolean).map((l) => JSON.parse(l)).reverse();
  } catch {
    return [];
  }
}
