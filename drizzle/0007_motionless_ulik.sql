CREATE TABLE "sign_in_codes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"token" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"user_id" uuid NOT NULL,
	"client_id" uuid NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	CONSTRAINT "sign_in_codes_token_unique" UNIQUE("token")
);
--> statement-breakpoint
ALTER TABLE "sign_in_codes" ADD CONSTRAINT "sign_in_codes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sign_in_codes" ADD CONSTRAINT "sign_in_codes_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_sign_in_codes_user_id" ON "sign_in_codes" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_sign_in_codes_client_id" ON "sign_in_codes" USING btree ("client_id");--> statement-breakpoint
CREATE INDEX "idx_sign_in_codes_user_client" ON "sign_in_codes" USING btree ("user_id","client_id");--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "sign_in_short_code";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "sign_in_short_code_expires";