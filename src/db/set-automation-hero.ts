import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { eq } from "drizzle-orm";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import * as schema from "./schema";

function dbUrl() {
  return process.env.DATABASE_URL ?? "file:./data/allpro.sqlite";
}

async function main() {
  const file = path.resolve(process.cwd(), "public/heroes/automation.jpg");
  if (!fs.existsSync(file)) {
    throw new Error("public/heroes/automation.jpg yok");
  }
  const buffer = fs.readFileSync(file);
  const client = createClient({ url: dbUrl() });
  const db = drizzle(client, { schema });
  const id = randomUUID();
  await db.insert(schema.media).values({
    id,
    filename: "automation-hero.jpg",
    mimeType: "image/jpeg",
    data: buffer.toString("base64"),
    size: buffer.byteLength,
    createdAt: new Date(),
  });
  await db
    .update(schema.hero)
    .set({ imageId: id })
    .where(eq(schema.hero.unit, "automation"));
  console.log("Otomasyon hero güncellendi:", id);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
