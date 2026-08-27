import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import fs from "node:fs";
import path from "node:path";
import * as schema from "./schema";

function databaseUrl() {
  const fromEnv = process.env.DATABASE_URL;
  if (fromEnv) return fromEnv;
  const filePath = path.join(process.cwd(), "data", "allpro.sqlite");
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  return `file:${filePath.replaceAll("\\", "/")}`;
}

const url = databaseUrl();
if (url.startsWith("file:")) {
  const filePath = url.replace(/^file:/, "");
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

const client = createClient({ url });

export const db = drizzle(client, { schema });
export { schema };

let ensured = false;
export async function getDb() {
  if (!ensured) {
    const { ensureTables } = await import("./ensure");
    await ensureTables();
    const { envTrue, seedDatabase } = await import("./seed");
    if (envTrue("SEED_DATABASE")) {
      await seedDatabase();
    }
    ensured = true;
  }
  return db;
}
