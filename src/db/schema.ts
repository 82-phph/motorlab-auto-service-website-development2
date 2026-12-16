import { integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export interface RequestItem {
  slug: string;
  name: string;
  sku: string;
  qty: number;
  price: number;
}

/** Все заявки с сайта: запись, обратный звонок, обратная связь, запрос на подбор запчастей */
export const requests = pgTable("requests", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  car: text("car"),
  year: integer("year"),
  service: text("service"),
  preferredDate: text("preferred_date"),
  preferredTime: text("preferred_time"),
  comment: text("comment"),
  items: jsonb("items").$type<RequestItem[]>(),
  source: text("source"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
