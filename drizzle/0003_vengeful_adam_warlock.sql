ALTER TABLE "users" ADD COLUMN "sign_in_short_code" varchar(24);--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "sign_in_short_code_expires" timestamp;