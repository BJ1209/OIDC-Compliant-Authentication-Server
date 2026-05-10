import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { usersTable } from "./users.js";
import { clientsTable } from "./clients.js";
import { timestamps } from "../db.helpers.js";

export const refreshTokensTable = pgTable("refresh_tokens", {
  id: uuid("id").primaryKey().notNull().defaultRandom(),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),

  userId: uuid("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  clientId: uuid("client_id").notNull().references(() => clientsTable.id, { onDelete: "cascade" }),

  ...timestamps,
}, (table) => [
  index("idx_refresh_tokens_user_id").on(table.userId),
  index("idx_refresh_tokens_client_id").on(table.clientId),
  index("idx_refresh_tokens_user_client").on(table.userId, table.clientId),
]);