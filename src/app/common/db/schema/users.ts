import { boolean, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "../db.helpers.js";

export const DEFAULT_DATA = {
  firstNameMinLength: 2,
  firstNameMaxLength: 45,

  lastNameMaxLength: 45,
  emailLength: 322,

  passwordMinLength: 8,
  passwordMaxLength: 66
};

export const usersTable = pgTable("users", {
  id: uuid("id").primaryKey().notNull().defaultRandom(),

  firstName: varchar("first_name", { length: DEFAULT_DATA.firstNameMaxLength }).notNull(),
  lastName: varchar("last_name", { length: DEFAULT_DATA.lastNameMaxLength }),

  role: varchar("role", { enum: ["admin", "developer", "user"] }).notNull().default("user"),

  email: varchar("email", { length: DEFAULT_DATA.emailLength }).notNull().unique(),
  emailVerificationCode: varchar("email_verification_code", { length: 10 }),
  emailVerificationCodeExpires: timestamp("email_verification_code_expires"),
  isVerified: boolean("is_verified").default(false).notNull(),

  password: varchar("password", { length: DEFAULT_DATA.passwordMaxLength }),
  salt: text('salt'),

  refreshToken: text("refresh_token"),

  signInShortCode: varchar("sign_in_short_code", { length: 24 }),
  signInShortCodeExpires: timestamp("sign_in_short_code_expires"),

  ...timestamps
});