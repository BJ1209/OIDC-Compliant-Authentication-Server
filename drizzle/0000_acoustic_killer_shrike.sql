CREATE TABLE "clients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"display_name" varchar(100) NOT NULL,
	"description" text,
	"icon_url" text,
	"homepage_url" text NOT NULL,
	"redirect_uri" text NOT NULL,
	"client_id" varchar(255) NOT NULL,
	"salt" text,
	"client_secret" varchar(255) NOT NULL,
	"status" varchar DEFAULT 'active' NOT NULL,
	"owner_id" uuid NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	CONSTRAINT "clients_client_id_unique" UNIQUE("client_id")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"first_name" varchar(45) NOT NULL,
	"last_name" varchar(45),
	"role" varchar DEFAULT 'user' NOT NULL,
	"email" varchar(322) NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"password" varchar(66),
	"salt" text,
	"refresh_token" text,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "clients" ADD CONSTRAINT "clients_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;