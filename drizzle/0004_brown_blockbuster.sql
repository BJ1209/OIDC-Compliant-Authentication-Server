ALTER TABLE "clients" DROP CONSTRAINT "clients_owner_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "clients" DROP COLUMN "owner_id";