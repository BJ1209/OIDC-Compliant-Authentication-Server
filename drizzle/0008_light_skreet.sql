ALTER TABLE "sign_in_codes" RENAME COLUMN "token" TO "code";--> statement-breakpoint
ALTER TABLE "sign_in_codes" DROP CONSTRAINT "sign_in_codes_token_unique";--> statement-breakpoint
ALTER TABLE "sign_in_codes" ADD CONSTRAINT "sign_in_codes_code_unique" UNIQUE("code");