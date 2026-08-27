import { desc, eq } from "drizzle-orm";
import { db, getDb } from "./index";
import {
  about,
  aboutHighlights,
  contact,
  hero,
  inquiries,
  media,
  projects,
  references,
  serviceItems,
  services,
} from "./schema";
import type { Unit } from "@/lib/units";

export async function getHero(unit: Unit) {
  await getDb();
  return db.query.hero.findFirst({ where: eq(hero.unit, unit) });
}

export async function getAbout(unit: Unit) {
  return db.query.about.findFirst({ where: eq(about.unit, unit) });
}

export async function getHighlights() {
  await getDb();
  return db.query.aboutHighlights.findMany({
    orderBy: (table, { asc }) => [asc(table.sortOrder)],
  });
}

export async function getServices(unit: Unit) {
  const rows = await db.query.services.findMany({
    where: eq(services.unit, unit),
    orderBy: (table, { asc }) => [asc(table.sortOrder)],
  });
  const items = await db.query.serviceItems.findMany();
  return rows.map((service) => ({
    ...service,
    items: items
      .filter((item) => item.serviceId === service.id)
      .sort((a, b) => a.sortOrder - b.sortOrder),
  }));
}

export async function getProjects(unit: Unit) {
  return db.query.projects.findMany({
    where: eq(projects.unit, unit),
    orderBy: (table, { asc }) => [asc(table.sortOrder), desc(table.year)],
  });
}

export async function getReferences(unit: Unit) {
  return db.query.references.findMany({
    where: eq(references.unit, unit),
    orderBy: (table, { asc }) => [asc(table.sortOrder)],
  });
}

export async function getContact(unit: Unit) {
  return (
    (await db.query.contact.findFirst({ where: eq(contact.unit, unit) })) ??
    (await db.query.contact.findFirst())
  );
}

export async function getMedia(id: string | null | undefined) {
  await getDb();
  if (!id) return null;
  return db.query.media.findFirst({ where: eq(media.id, id) });
}

export async function getHomeData(unit: Unit) {
  await getDb();
  const [heroRow, aboutRow, highlights, serviceRows, projectRows, referenceRows, contactRow] =
    await Promise.all([
      getHero(unit),
      getAbout(unit),
      getHighlights(),
      getServices(unit),
      getProjects(unit),
      getReferences(unit),
      getContact(unit),
    ]);

  return {
    hero: heroRow,
    about: aboutRow,
    highlights,
    services: serviceRows,
    projects: projectRows,
    references: referenceRows,
    contact: contactRow,
  };
}

export async function getInquiries() {
  await getDb();
  return db.query.inquiries.findMany({
    orderBy: (table, { desc: d }) => [d(table.createdAt)],
  });
}

export async function getAllHero() {
  await getDb();
  return db.query.hero.findMany();
}

export async function getAllAbout() {
  await getDb();
  return db.query.about.findMany();
}

export async function getAllContact() {
  await getDb();
  return db.query.contact.findMany();
}

export async function getAllServices() {
  await getDb();
  const rows = await db.query.services.findMany({
    orderBy: (table, { asc }) => [asc(table.unit), asc(table.sortOrder)],
  });
  const items = await db.query.serviceItems.findMany();
  return rows.map((service) => ({
    ...service,
    items: items
      .filter((item) => item.serviceId === service.id)
      .sort((a, b) => a.sortOrder - b.sortOrder),
  }));
}

export async function getAllProjects() {
  await getDb();
  return db.query.projects.findMany({
    orderBy: (table, { asc }) => [asc(table.unit), asc(table.sortOrder)],
  });
}

export async function getAllReferences() {
  await getDb();
  return db.query.references.findMany({
    orderBy: (table, { asc }) => [asc(table.unit), asc(table.sortOrder)],
  });
}
