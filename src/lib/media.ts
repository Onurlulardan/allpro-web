import { randomUUID } from "node:crypto";
import { db, getDb } from "@/db";
import { media } from "@/db/schema";

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export async function saveUpload(file: File | null | undefined) {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Görsel 10 MB sınırını aşıyor.");
  }
  await getDb();
  const buffer = Buffer.from(await file.arrayBuffer());
  const id = randomUUID();
  await db.insert(media).values({
    id,
    filename: file.name || "upload",
    mimeType: file.type || "application/octet-stream",
    data: buffer.toString("base64"),
    size: buffer.byteLength,
    createdAt: new Date(),
  });
  return id;
}
