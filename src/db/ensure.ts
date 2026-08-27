import { db } from "./index";

const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, filename TEXT NOT NULL, mime_type TEXT NOT NULL, data TEXT NOT NULL, size INTEGER NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, name TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS hero (id TEXT PRIMARY KEY, unit TEXT NOT NULL UNIQUE, title TEXT NOT NULL, subtitle TEXT NOT NULL, description TEXT NOT NULL, image_id TEXT, years TEXT NOT NULL, project_count TEXT NOT NULL, staff_count TEXT NOT NULL, satisfaction TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS about (id TEXT PRIMARY KEY, unit TEXT NOT NULL UNIQUE, title TEXT NOT NULL, description TEXT NOT NULL, vision TEXT NOT NULL, mission TEXT NOT NULL, image_id TEXT)`,
  `CREATE TABLE IF NOT EXISTS about_highlights (id TEXT PRIMARY KEY, text TEXT NOT NULL, sort_order INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS services (id TEXT PRIMARY KEY, unit TEXT NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL, image_id TEXT, sort_order INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS service_items (id TEXT PRIMARY KEY, service_id TEXT NOT NULL, text TEXT NOT NULL, sort_order INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS projects (id TEXT PRIMARY KEY, unit TEXT NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL, year INTEGER NOT NULL, image_id TEXT, sort_order INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS client_references (id TEXT PRIMARY KEY, unit TEXT NOT NULL, title TEXT NOT NULL, logo_id TEXT, sort_order INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS contact (id TEXT PRIMARY KEY, unit TEXT NOT NULL UNIQUE, address TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, map_location TEXT NOT NULL DEFAULT '', linkedin_url TEXT NOT NULL DEFAULT '', whatsapp_url TEXT NOT NULL DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS inquiries (id TEXT PRIMARY KEY, unit TEXT NOT NULL DEFAULT 'energy', name TEXT NOT NULL, company TEXT NOT NULL DEFAULT '', email TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', subject TEXT NOT NULL, message TEXT NOT NULL, created_at INTEGER NOT NULL)`,
];

export async function ensureTables() {
  await db.$client.execute("PRAGMA busy_timeout = 8000");
  for (const statement of STATEMENTS) {
    await db.$client.execute(statement);
  }
}
