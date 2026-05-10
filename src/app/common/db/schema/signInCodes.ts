import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { usersTable } from "./users.js";
import { clientsTable } from "./clients.js";
import { timestamps } from "../db.helpers.js";

export const signInCodesTable = pgTable("sign_in_codes", {
  id: uuid("id").primaryKey().notNull().defaultRandom(),
  code: text("code").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),

  userId: uuid("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  clientId: uuid("client_id").notNull().references(() => clientsTable.id, { onDelete: "cascade" }),

  ...timestamps,
}, (table) => [
  index("idx_sign_in_codes_user_id").on(table.userId),
  index("idx_sign_in_codes_client_id").on(table.clientId),
  index("idx_sign_in_codes_user_client").on(table.userId, table.clientId),
]);