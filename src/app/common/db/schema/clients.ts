import { pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "../db.helpers.js";
import { usersTable } from "./users.js";

export const clientsTable = pgTable("clients", {
  id: uuid("id").primaryKey().notNull().defaultRandom(),

  displayName: varchar("display_name", { length: 100 }).notNull(),
  description: text(),

  iconUrl: text("icon_url"),
  homepageUrl: text("homepage_url").notNull(),
  redirectUri: text("redirect_uri").notNull(),

  clientId: varchar("client_id", { length: 255 }).unique().notNull(),
  clientSalt: text("salt"),
  clientSecret: varchar("client_secret", { length: 255 }).notNull(),

  status: varchar("status", { enum: ["active", "suspended", "deleted"] }).notNull().default("active"),

  ownerId: uuid("owner_id").notNull().references(() => usersTable.id),

  ...timestamps
});