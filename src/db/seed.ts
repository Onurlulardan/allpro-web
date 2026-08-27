import { hash } from "bcryptjs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import * as schema from "./schema";

const LIVE = "https://allproenerji.com";
const MAX_BYTES = 4 * 1024 * 1024;

type LiveUnit = "ENERGY" | "AUTOMATION";
const UNIT_MAP = { ENERGY: "energy", AUTOMATION: "automation" } as const;

export function envTrue(name: string) {
  return ["1", "true", "yes", "on"].includes((process.env[name] ?? "").trim().toLowerCase());
}

async function liveJson<T>(pathname: string): Promise<T> {
  const res = await fetch(`${LIVE}${pathname}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`${pathname} ${res.status}`);
  return res.json() as Promise<T>;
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

function listImages(dir: string): LocalFile[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.(png|jpe?g|webp|gif)$/i.test(file))
    .map((file) => ({ dir, file }));
}

function publicRoots() {
  return [
    path.join(process.cwd(), "public"),
    path.join(process.cwd(), "..", "public"),
  ].filter((dir) => fs.existsSync(dir));
}

function collectLocalFiles() {
  const dirs = [
    path.resolve(process.cwd(), "..", "allpronew2", "uploads"),
    path.resolve(process.cwd(), "..", "allpronew2", "public", "images"),
    ...publicRoots().flatMap((root) => [
      path.join(root, "seed", "photos"),
      path.join(root, "seed", "logos"),
      path.join(root, "heroes"),
    ]),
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

export async function seedDatabase(options?: { force?: boolean }) {
  const force = options?.force === true || envTrue("SEED_FORCE");
  const url = dbUrl();
  const client = createClient({ url });
  const db = drizzle(client, { schema });
  for (const statement of TABLE_SQL) {
    await client.execute(statement);
  }

  const existing = await client.execute("select count(*) as c from hero");
  const heroCount = Number(existing.rows[0]?.c ?? 0);
  if (!force && heroCount > 0) {
    console.log("SEED_DATABASE: içerik zaten var, atlandı. Sıfırdan doldurmak için SEED_FORCE=true");
    return { skipped: true as const };
  }

  const { allLocal, photoFiles, logoFiles } = collectLocalFiles();
  console.log(
    `Seed görsel havuzu: ${photoFiles.length} foto, ${logoFiles.length} logo`,
  );

  console.log("Canlı siteden içerik çekiliyor…");
  const [heroRes, aboutRes, servicesRes, projectsRes, refsRes, contactRes, highlightsRes] =
    await Promise.all([
      liveJson<{ data: LiveHero[] }>("/api/hero"),
      liveJson<{ data: LiveAbout[] }>("/api/about"),
      liveJson<{ data: LiveService[] }>("/api/services"),
      liveJson<{ data: LiveProject[] }>("/api/projects"),
      liveJson<{ data: LiveRef[] }>("/api/referances"),
      liveJson<{ data: LiveContact[] }>("/api/contact"),
      liveJson<{ data: { id: number; text: string }[] }>("/api/about_ingredients"),
    ]);

  const mediaRows: (typeof schema.media.$inferInsert)[] = [];
  let photoIndex = 0;
  let logoIndex = 0;

  function readLocal(item: LocalFile) {
    return fromBuffer(item.file, fs.readFileSync(path.join(item.dir, item.file)));
  }

  function fetchImage(fileName: string | null | undefined, kind: "photo" | "logo") {
    if (fileName?.trim()) {
      const base = path.basename(fileName);
      const exact = allLocal.find((item) => item.file === base);
      if (exact) return readLocal(exact);
    }
    const pool = kind === "logo" ? logoFiles : photoFiles;
    if (!pool.length) return null;
    const index = kind === "logo" ? logoIndex++ : photoIndex++;
    return readLocal(pool[index % pool.length]);
  }

  function storeImage(fileName: string | null | undefined, kind: "photo" | "logo") {
    const image = fetchImage(fileName, kind);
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
    if (!found) return storeImage(names[0], "photo");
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

  const heroRows = [];
  for (const row of heroRes.data) {
    const unit = UNIT_MAP[row.businessUnit];
    heroRows.push({
      id: randomUUID(),
      unit,
      title: row.title,
      subtitle: row.subtitle,
      description: row.desc,
      imageId:
        unit === "automation"
          ? storeNamed(["automation.jpg", "project-automation.jpg", "service-automation.jpg"])
          : storeNamed(["hero-image.jpg", "service-electrical.jpg", "project-energy.jpg"]),
      years: row.years,
      projectCount: row.project_count,
      staffCount: row.staff_count,
      satisfaction: row.satisfaction,
    });
  }

  const aboutImageId = storeNamed(["about-image.jpg"]);
  const aboutRows = [];
  for (const row of aboutRes.data) {
    aboutRows.push({
      id: randomUUID(),
      unit: UNIT_MAP[row.businessUnit],
      title: row.title,
      description: row.desc,
      vision: row.vision,
      mission: row.mission,
      imageId: aboutImageId,
    });
  }

  const serviceRows: (typeof schema.services.$inferInsert)[] = [];
  const itemRows: (typeof schema.serviceItems.$inferInsert)[] = [];
  for (const [index, row] of servicesRes.data.entries()) {
    const id = randomUUID();
    const title = row.title.toLowerCase();
    const named = title.includes("otomasyon")
      ? ["service-automation.jpg"]
      : title.includes("ges") || title.includes("güneş")
        ? ["service-electrical.jpg"]
        : title.includes("trafo")
          ? ["service-transformer.jpg", "project-transformer.jpg"]
          : title.includes("güç") || title.includes("panel")
            ? ["service-panel.jpg", "service-power-quality.jpg"]
            : ["service-consulting.jpg", "service-electrical.jpg"];
    serviceRows.push({
      id,
      unit: UNIT_MAP[row.businessUnit],
      title: row.title,
      description: row.desc,
      imageId: storeNamed(named),
      sortOrder: index,
    });
    row.service_ingredientss?.forEach((item, itemIndex) => {
      itemRows.push({
        id: randomUUID(),
        serviceId: id,
        text: item.text.trim(),
        sortOrder: itemIndex,
      });
    });
  }

  const projectRows = [];
  for (const [index, row] of projectsRes.data.entries()) {
    const title = row.title.toLowerCase();
    const named = title.includes("otomasyon")
      ? ["project-automation.jpg"]
      : title.includes("trafo")
        ? ["project-transformer.jpg"]
        : ["project-energy.jpg", "hero-image.jpg"];
    projectRows.push({
      id: randomUUID(),
      unit: UNIT_MAP[row.businessUnit],
      title: row.title.trim(),
      description: row.desc,
      year: row.year,
      imageId: storeNamed(named),
      sortOrder: row.order ?? index,
    });
  }

  const referenceRows = [];
  for (const [index, row] of refsRes.data.entries()) {
    const title = (row.title?.trim() || row.sector?.trim() || "Referans").trim();
    referenceRows.push({
      id: randomUUID(),
      unit: UNIT_MAP[row.businessUnit],
      title,
      logoId: storeImage(row.logo, "logo"),
      sortOrder: row.order ?? index,
    });
  }

  const contactRows = contactRes.data.map((row) => ({
    id: randomUUID(),
    unit: UNIT_MAP[row.businessUnit],
    address: row.adress,
    phone: row.phone.replace(/\s+/g, " ").trim(),
    email: row.email,
    mapLocation: row.map_location.trim(),
    linkedinUrl: row.linkedin_url.trim(),
    whatsappUrl: row.twitter_url.trim(),
  }));

  const highlightRows = highlightsRes.data.map((row, index) => ({
    id: randomUUID(),
    text: row.text,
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

type LiveHero = {
  title: string;
  subtitle: string;
  desc: string;
  image: string | null;
  years: string;
  project_count: string;
  staff_count: string;
  satisfaction: string;
  businessUnit: LiveUnit;
};

type LiveAbout = {
  title: string;
  desc: string;
  vision: string;
  mission: string;
  businessUnit: LiveUnit;
};

type LiveService = {
  title: string;
  desc: string;
  picture: string | null;
  businessUnit: LiveUnit;
  service_ingredientss?: { text: string }[];
};

type LiveProject = {
  title: string;
  desc: string;
  image: string | null;
  year: number;
  order: number | null;
  businessUnit: LiveUnit;
};

type LiveRef = {
  title: string;
  sector: string | null;
  logo: string | null;
  order: number | null;
  businessUnit: LiveUnit;
};

type LiveContact = {
  adress: string;
  phone: string;
  email: string;
  map_location: string;
  linkedin_url: string;
  twitter_url: string;
  businessUnit: LiveUnit;
};

const invokedDirectly = process.argv.some((arg) =>
  arg.replaceAll("\\", "/").endsWith("src/db/seed.ts"),
);
if (invokedDirectly) {
  seedDatabase({ force: true }).catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
