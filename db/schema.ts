import { pgTable, uuid, varchar, text, timestamp, index } from "drizzle-orm/pg-core";

export const demoRequests = pgTable(
  "demo_requests",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    organization: varchar("organization", { length: 180 }).notNull(),
    role: varchar("role", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    phone: varchar("phone", { length: 30 }),
    organizationLevel: varchar("organization_level", { length: 32 }).notNull(),
    message: text("message"),
    status: varchar("status", { length: 32 }).notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_demo_requests_created_at").on(table.createdAt),
    index("idx_demo_requests_status").on(table.status),
    index("idx_demo_requests_email").on(table.email),
  ]
);

export type DemoRequest = typeof demoRequests.$inferSelect;
export type NewDemoRequest = typeof demoRequests.$inferInsert;
