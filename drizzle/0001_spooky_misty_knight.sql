ALTER TABLE "users" ADD COLUMN "email_verification_code" varchar(10);--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "emailVerificationCodeExpires" timestamp;