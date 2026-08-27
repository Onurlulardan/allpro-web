import { defineConfig } from "drizzle-kit";
import fs from "node:fs";
import path from "node:path";

const filePath = path.join(process.cwd(), "data", "allpro.sqlite");
fs.mkdirSync(path.dirname(filePath), { recursive: true });

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? `file:${filePath.replaceAll("\\", "/")}`,
  },
});
