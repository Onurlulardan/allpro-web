import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const media = sqliteTable("media", {
  id: text("id").primaryKey(),
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  data: text("data").notNull(),
  size: integer("size").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
});

export const hero = sqliteTable("hero", {
  id: text("id").primaryKey(),
  unit: text("unit").notNull().unique(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  description: text("description").notNull(),
  imageId: text("image_id"),
  years: text("years").notNull(),
  projectCount: text("project_count").notNull(),
  staffCount: text("staff_count").notNull(),
  satisfaction: text("satisfaction").notNull(),
});

export const about = sqliteTable("about", {
  id: text("id").primaryKey(),
  unit: text("unit").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  vision: text("vision").notNull(),
  mission: text("mission").notNull(),
  imageId: text("image_id"),
});

export const aboutHighlights = sqliteTable("about_highlights", {
  id: text("id").primaryKey(),
  text: text("text").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const services = sqliteTable("services", {
  id: text("id").primaryKey(),
  unit: text("unit").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageId: text("image_id"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const serviceItems = sqliteTable("service_items", {
  id: text("id").primaryKey(),
  serviceId: text("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const projects = sqliteTable("projects", {
  id: text("id").primaryKey(),
  unit: text("unit").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  year: integer("year").notNull(),
  imageId: text("image_id"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const references = sqliteTable("client_references", {
  id: text("id").primaryKey(),
  unit: text("unit").notNull(),
  title: text("title").notNull(),
  logoId: text("logo_id"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const contact = sqliteTable("contact", {
  id: text("id").primaryKey(),
  unit: text("unit").notNull().unique(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  mapLocation: text("map_location").notNull().default(""),
  linkedinUrl: text("linkedin_url").notNull().default(""),
  whatsappUrl: text("whatsapp_url").notNull().default(""),
});

export const inquiries = sqliteTable("inquiries", {
  id: text("id").primaryKey(),
  unit: text("unit").notNull().default("energy"),
  name: text("name").notNull(),
  company: text("company").notNull().default(""),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});
