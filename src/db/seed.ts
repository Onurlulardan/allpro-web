import { hash } from "bcryptjs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import * as schema from "./schema";
import fallbackContent from "./fallback-content.json";

const MAX_BYTES = 4 * 1024 * 1024;

type Fallback = typeof fallbackContent;

export function envTrue(name: string) {
  return ["1", "true", "yes", "on"].includes((process.env[name] ?? "").trim().toLowerCase());
}

export function isNextBuildPhase() {
  if (process.env.npm_lifecycle_event === "build") return true;
  const phase = process.env.NEXT_PHASE ?? "";
  return (
    phase.includes("phase-production-build") || phase.includes("phase-development-build")
  );
}

function mimeFromName(name: string, fallback: string) {
  const lower = name.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".svg")) return "image/svg+xml";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  return fallback;
}

function fromBuffer(fileName: string, buffer: Buffer, mimeHint = "image/jpeg") {
  if (buffer.byteLength === 0 || buffer.byteLength > MAX_BYTES) return null;
  return {
    filename: path.basename(fileName),
    mimeType: mimeFromName(fileName, mimeHint).split(";")[0],
    data: buffer.toString("base64"),
    size: buffer.byteLength,
  };
}

type LocalFile = { dir: string; file: string };

function existsDir(dir: string) {
  return fs.existsSync(/* turbopackIgnore: true */ dir);
}

function listImages(dir: string): LocalFile[] {
  if (!existsDir(dir)) return [];
  return fs
    .readdirSync(/* turbopackIgnore: true */ dir)
    .filter((file) => /\.(png|jpe?g|webp|gif)$/i.test(file))
    .map((file) => ({ dir, file }));
}

function collectLocalFiles() {
  const dirs = [
    path.join(process.cwd(), "public", "seed", "photos"),
    path.join(process.cwd(), "public", "seed", "logos"),
    path.join(process.cwd(), "public", "heroes"),
  ];
  const allLocal = dirs.flatMap(listImages);
  return {
    allLocal,
    photoFiles: allLocal.filter((item) => /\.(jpe?g)$/i.test(item.file)),
    logoFiles: allLocal.filter((item) => /\.(png|webp)$/i.test(item.file)),
  };
}

function findNamed(allLocal: LocalFile[], names: string[]) {
  for (const name of names) {
    const found = allLocal.find((item) => item.file.toLowerCase() === name.toLowerCase());
    if (found) return found;
  }
  return null;
}

function dbUrl() {
  const fromEnv = process.env.DATABASE_URL ?? "file:./data/allpro.sqlite";
  if (fromEnv.startsWith("file:")) {
    const filePath = fromEnv.replace(/^file:/, "");
    fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
  }
  return fromEnv;
}

const TABLE_SQL = [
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

function namedForService(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("otomasyon") || lower.includes("programlama") || lower.includes("simülasyon")) {
    return ["service-automation.jpg", "project-automation.jpg"];
  }
  if (lower.includes("ges") || lower.includes("güneş")) {
    return ["service-electrical.jpg"];
  }
  if (lower.includes("trafo")) {
    return ["service-transformer.jpg", "project-transformer.jpg"];
  }
  if (lower.includes("güç") || lower.includes("panel") || lower.includes("elektrik")) {
    return ["service-panel.jpg", "service-power-quality.jpg", "service-electrical.jpg"];
  }
  return ["service-consulting.jpg", "service-electrical.jpg"];
}

function namedForProject(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("otomasyon")) return ["project-automation.jpg"];
  if (lower.includes("trafo")) return ["project-transformer.jpg"];
  return ["project-energy.jpg", "hero-image.jpg"];
}

let inFlight: Promise<{ skipped: boolean; media?: number }> | null = null;

export async function seedDatabase(options?: { force?: boolean }) {
  if (isNextBuildPhase() && options?.force !== true) {
    console.log("SEED_DATABASE: next build sırasında atlandı, runtime’da çalışacak.");
    return { skipped: true as const };
  }
  if (!inFlight) {
    inFlight = runSeed(options).finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}

async function runSeed(options?: { force?: boolean }) {
  const force = options?.force === true || envTrue("SEED_FORCE");
  const url = dbUrl();
  const client = createClient({ url });
  const db = drizzle(client, { schema });
  await client.execute("PRAGMA busy_timeout = 8000");
  for (const statement of TABLE_SQL) {
    await client.execute(statement);
  }

  const existing = await client.execute("select count(*) as c from hero");
  const heroCount = Number(existing.rows[0]?.c ?? 0);
  if (!force && heroCount > 0) {
    console.log("SEED_DATABASE: içerik zaten var, atlandı.");
    return { skipped: true as const };
  }

  if (force) {
    console.warn(
      "SEED_FORCE=true: veritabanı silinip yeniden doldurulacak. İlk başarılı seed’den sonra SEED_FORCE=false yapın.",
    );
  }

  const content = fallbackContent as Fallback;
  const { allLocal, photoFiles, logoFiles } = collectLocalFiles();
  console.log(`Seed görsel havuzu: ${photoFiles.length} foto, ${logoFiles.length} logo`);
  console.log("Seed içeriği paketlenmiş fallback’ten yazılıyor (canlı siteye istek yok).");

  const mediaRows: (typeof schema.media.$inferInsert)[] = [];
  let photoIndex = 0;
  let logoIndex = 0;

  function readLocal(item: LocalFile) {
    const filePath = path.join(item.dir, item.file);
    return fromBuffer(item.file, fs.readFileSync(/* turbopackIgnore: true */ filePath));
  }

  function fetchImage(kind: "photo" | "logo") {
    const pool = kind === "logo" ? logoFiles : photoFiles;
    if (!pool.length) return null;
    const index = kind === "logo" ? logoIndex++ : photoIndex++;
    return readLocal(pool[index % pool.length]);
  }

  function storeImage(kind: "photo" | "logo") {
    const image = fetchImage(kind);
    if (!image) return null;
    const id = randomUUID();
    mediaRows.push({
      id,
      filename: image.filename,
      mimeType: image.mimeType,
      data: image.data,
      size: image.size,
      createdAt: new Date(),
    });
    return id;
  }

  function storeNamed(names: string[]) {
    const found = findNamed(allLocal, names);
    if (!found) return storeImage("photo");
    const image = readLocal(found);
    if (!image) return null;
    const id = randomUUID();
    mediaRows.push({
      id,
      filename: image.filename,
      mimeType: image.mimeType,
      data: image.data,
      size: image.size,
      createdAt: new Date(),
    });
    return id;
  }

  const heroRows = content.hero.map((row) => ({
    id: randomUUID(),
    unit: row.unit,
    title: row.title,
    subtitle: row.subtitle,
    description: row.desc,
    imageId:
      row.unit === "automation"
        ? storeNamed(["automation.jpg", "project-automation.jpg", "service-automation.jpg"])
        : storeNamed(["hero-image.jpg", "service-electrical.jpg", "project-energy.jpg"]),
    years: row.years,
    projectCount: row.project_count,
    staffCount: row.staff_count,
    satisfaction: row.satisfaction,
  }));

  const aboutImageId = storeNamed(["about-image.jpg"]);
  const aboutRows = content.about.map((row) => ({
    id: randomUUID(),
    unit: row.unit,
    title: row.title,
    description: row.desc,
    vision: row.vision,
    mission: row.mission,
    imageId: aboutImageId,
  }));

  const serviceRows: (typeof schema.services.$inferInsert)[] = [];
  const itemRows: (typeof schema.serviceItems.$inferInsert)[] = [];
  content.services.forEach((row, index) => {
    const id = randomUUID();
    serviceRows.push({
      id,
      unit: row.unit,
      title: row.title,
      description: row.desc,
      imageId: storeNamed(namedForService(row.title)),
      sortOrder: index,
    });
    row.items.forEach((text, itemIndex) => {
      itemRows.push({
        id: randomUUID(),
        serviceId: id,
        text,
        sortOrder: itemIndex,
      });
    });
  });

  const projectRows = content.projects.map((row, index) => ({
    id: randomUUID(),
    unit: row.unit,
    title: row.title.trim(),
    description: row.desc,
    year: row.year,
    imageId: storeNamed(namedForProject(row.title)),
    sortOrder: row.sort_order ?? index,
  }));

  const referenceRows = content.references.map((row, index) => ({
    id: randomUUID(),
    unit: row.unit,
    title: row.title.trim(),
    logoId: storeImage("logo"),
    sortOrder: row.sort_order ?? index,
  }));

  const contactRows = content.contact.map((row) => ({
    id: randomUUID(),
    unit: row.unit,
    address: row.address,
    phone: row.phone.replace(/\s+/g, " ").trim(),
    email: row.email,
    mapLocation: row.map_location.trim(),
    linkedinUrl: row.linkedin_url.trim(),
    whatsappUrl: row.whatsapp_url.trim(),
  }));

  const highlightRows = content.highlights.map((text, index) => ({
    id: randomUUID(),
    text,
    sortOrder: index,
  }));

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@allproenerji.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Allpro2026!";
  const passwordHash = await hash(adminPassword, 10);

  console.log("SQLite yazılıyor…");

  await db.delete(schema.serviceItems);
  await db.delete(schema.services);
  await db.delete(schema.projects);
  await db.delete(schema.references);
  await db.delete(schema.aboutHighlights);
  await db.delete(schema.about);
  await db.delete(schema.hero);
  await db.delete(schema.contact);
  await db.delete(schema.users);
  await db.delete(schema.media);

  if (mediaRows.length) await db.insert(schema.media).values(mediaRows);
  await db.insert(schema.users).values({
    id: randomUUID(),
    email: adminEmail,
    passwordHash,
    name: "ALLPRO Admin",
  });
  if (heroRows.length) await db.insert(schema.hero).values(heroRows);
  if (aboutRows.length) await db.insert(schema.about).values(aboutRows);
  if (highlightRows.length) await db.insert(schema.aboutHighlights).values(highlightRows);
  if (serviceRows.length) await db.insert(schema.services).values(serviceRows);
  if (itemRows.length) await db.insert(schema.serviceItems).values(itemRows);
  if (projectRows.length) await db.insert(schema.projects).values(projectRows);
  if (referenceRows.length) await db.insert(schema.references).values(referenceRows);
  if (contactRows.length) await db.insert(schema.contact).values(contactRows);

  console.log(
    `Seed tamam: ${mediaRows.length} görsel, ${serviceRows.length} hizmet, ${projectRows.length} proje, ${referenceRows.length} referans.`,
  );
  console.log(`Admin: ${adminEmail}`);
  return { skipped: false as const, media: mediaRows.length };
}

const invokedDirectly = process.argv.some((arg) =>
  arg.replaceAll("\\", "/").endsWith("src/db/seed.ts"),
);
if (invokedDirectly) {
  seedDatabase({ force: true }).catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
