import { pgTable, text, serial, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const applicationsTable = pgTable("applications", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  carrier: text("carrier"),
  age: text("age").notNull(),
  incomeStatus: text("income_status").notNull(),
  loanAmount: text("loan_amount").notNull(),
  basicLivelihood: text("basic_livelihood"),
  fourInsurances: text("four_insurances"),
  disabilityRegistered: text("disability_registered"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertApplicationSchema = createInsertSchema(applicationsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  status: true,
});
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applicationsTable.$inferSelect;

export const telegramSettingsTable = pgTable("telegram_settings", {
  id: serial("id").primaryKey(),
  botToken: text("bot_token"),
  chatId: text("chat_id"),
  enabled: boolean("enabled").notNull().default(false),
  botUsername: text("bot_username"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type TelegramSettings = typeof telegramSettingsTable.$inferSelect;

export const adminSettingsTable = pgTable("admin_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
