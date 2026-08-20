CREATE TABLE "demo_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(120) NOT NULL,
	"organization" varchar(180) NOT NULL,
	"role" varchar(120) NOT NULL,
	"email" varchar(254) NOT NULL,
	"phone" varchar(30),
	"organization_level" varchar(32) NOT NULL,
	"message" text,
	"status" varchar(32) DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "idx_demo_requests_created_at" ON "demo_requests" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_demo_requests_status" ON "demo_requests" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_demo_requests_email" ON "demo_requests" USING btree ("email");