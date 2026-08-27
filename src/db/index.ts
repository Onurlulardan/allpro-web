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

let initPromise: Promise<void> | null = null;

export async function getDb() {
  if (!initPromise) {
    initPromise = initialize();
  }
  await initPromise;
  return db;
}

async function initialize() {
  try {
    const { ensureTables } = await import("./ensure");
    await ensureTables();
    const { envTrue, isNextBuildPhase, seedDatabase } = await import("./seed");
    if (isNextBuildPhase()) return;
    if (envTrue("SEED_DATABASE")) {
      await seedDatabase();
    }
  } catch (error) {
    console.error("[db] initialization failed; site continues without seed", error);
  }
}
