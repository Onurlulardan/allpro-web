"use server";

import { compare } from "bcryptjs";
import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, getDb } from "@/db";
import {
  about,
  aboutHighlights,
  contact,
  hero,
  inquiries,
  projects,
  references,
  serviceItems,
  services,
  users,
} from "@/db/schema";
import { clearSession, createSession, getSessionUserId } from "@/lib/auth";
import { saveUpload } from "@/lib/media";

async function requireAdmin() {
  const userId = await getSessionUserId();
  if (!userId) redirect("/admin/login");
}

function revalidateSite() {
  revalidatePath("/", "layout");
}

export async function loginAction(formData: FormData) {
  await getDb();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const user = await db.query.users.findFirst({ where: eq(users.email, email) });
  if (!user || !(await compare(password, user.passwordHash))) {
    return { error: "E-posta veya şifre hatalı." };
  }
  await createSession(user.id);
  redirect("/admin");
}

export async function logoutAction() {
  await clearSession();
  redirect("/admin/login");
}

export async function updateHeroAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const id = String(formData.get("id"));
  const imageId = (await saveUpload(formData.get("image") as File)) ?? undefined;
  await db
    .update(hero)
    .set({
      title: String(formData.get("title") || ""),
      subtitle: String(formData.get("subtitle") || ""),
      description: String(formData.get("description") || ""),
      years: String(formData.get("years") || ""),
      projectCount: String(formData.get("projectCount") || ""),
      staffCount: String(formData.get("staffCount") || ""),
      satisfaction: String(formData.get("satisfaction") || ""),
      ...(imageId ? { imageId } : {}),
    })
    .where(eq(hero.id, id));
  revalidateSite();
}

export async function updateAboutAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const id = String(formData.get("id"));
  const imageId = (await saveUpload(formData.get("image") as File)) ?? undefined;
  await db
    .update(about)
    .set({
      title: String(formData.get("title") || ""),
      description: String(formData.get("description") || ""),
      vision: String(formData.get("vision") || ""),
      mission: String(formData.get("mission") || ""),
      ...(imageId ? { imageId } : {}),
    })
    .where(eq(about.id, id));
  revalidateSite();
}

export async function replaceHighlightsAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const lines = String(formData.get("highlights") || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  await db.delete(aboutHighlights);
  if (lines.length) {
    await db.insert(aboutHighlights).values(
      lines.map((text, index) => ({
        id: randomUUID(),
        text,
        sortOrder: index,
      })),
    );
  }
  revalidateSite();
}

export async function updateContactAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const id = String(formData.get("id"));
  await db
    .update(contact)
    .set({
      address: String(formData.get("address") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      mapLocation: String(formData.get("mapLocation") || ""),
      linkedinUrl: String(formData.get("linkedinUrl") || ""),
      whatsappUrl: String(formData.get("whatsappUrl") || ""),
    })
    .where(eq(contact.id, id));
  revalidateSite();
}

export async function saveServiceAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const id = String(formData.get("id") || randomUUID());
  const existing = String(formData.get("id") || "");
  const imageId = (await saveUpload(formData.get("image") as File)) ?? undefined;
  const items = String(formData.get("items") || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (existing) {
    await db
      .update(services)
      .set({
        unit: String(formData.get("unit") || "energy"),
        title: String(formData.get("title") || ""),
        description: String(formData.get("description") || ""),
        sortOrder: Number(formData.get("sortOrder") || 0),
        ...(imageId ? { imageId } : {}),
      })
      .where(eq(services.id, id));
    await db.delete(serviceItems).where(eq(serviceItems.serviceId, id));
  } else {
    await db.insert(services).values({
      id,
      unit: String(formData.get("unit") || "energy"),
      title: String(formData.get("title") || ""),
      description: String(formData.get("description") || ""),
      imageId: imageId ?? null,
      sortOrder: Number(formData.get("sortOrder") || 0),
    });
  }
  if (items.length) {
    await db.insert(serviceItems).values(
      items.map((text, index) => ({
        id: randomUUID(),
        serviceId: id,
        text,
        sortOrder: index,
      })),
    );
  }
  revalidateSite();
}

export async function deleteServiceAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const id = String(formData.get("id"));
  await db.delete(serviceItems).where(eq(serviceItems.serviceId, id));
  await db.delete(services).where(eq(services.id, id));
  revalidateSite();
}

export async function saveProjectAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const existing = String(formData.get("id") || "");
  const id = existing || randomUUID();
  const imageId = (await saveUpload(formData.get("image") as File)) ?? undefined;
  const values = {
    unit: String(formData.get("unit") || "energy"),
    title: String(formData.get("title") || ""),
    description: String(formData.get("description") || ""),
    year: Number(formData.get("year") || new Date().getFullYear()),
    sortOrder: Number(formData.get("sortOrder") || 0),
    ...(imageId ? { imageId } : {}),
  };
  if (existing) {
    await db.update(projects).set(values).where(eq(projects.id, id));
  } else {
    await db.insert(projects).values({ id, imageId: imageId ?? null, ...values });
  }
  revalidateSite();
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  await db.delete(projects).where(eq(projects.id, String(formData.get("id"))));
  revalidateSite();
}

export async function saveReferenceAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  const existing = String(formData.get("id") || "");
  const id = existing || randomUUID();
  const logoId = (await saveUpload(formData.get("logo") as File)) ?? undefined;
  const values = {
    unit: String(formData.get("unit") || "energy"),
    title: String(formData.get("title") || ""),
    sortOrder: Number(formData.get("sortOrder") || 0),
    ...(logoId ? { logoId } : {}),
  };
  if (existing) {
    await db.update(references).set(values).where(eq(references.id, id));
  } else {
    await db.insert(references).values({ id, logoId: logoId ?? null, ...values });
  }
  revalidateSite();
}

export async function deleteReferenceAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  await db.delete(references).where(eq(references.id, String(formData.get("id"))));
  revalidateSite();
}

export async function deleteInquiryAction(formData: FormData) {
  await requireAdmin();
  await getDb();
  await db.delete(inquiries).where(eq(inquiries.id, String(formData.get("id"))));
}
