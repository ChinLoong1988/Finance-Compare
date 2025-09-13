import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Companies table for user submissions
export const companies = pgTable("companies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  email: text("email").notNull(),
  mobile: text("mobile").notNull(),
  revenue: decimal("revenue", { precision: 15, scale: 2 }).notNull(),
  ebit: decimal("ebit", { precision: 15, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

// Competitors table for industry leaders
export const competitors = pgTable("competitors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticker: text("ticker").notNull().unique(),
  companyName: text("company_name").notNull(),
  revenue: decimal("revenue", { precision: 15, scale: 2 }).notNull(),
  ebit: decimal("ebit", { precision: 15, scale: 2 }).notNull(),
  fiscalYear: text("fiscal_year").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

// Comments table for user feedback
export const comments = pgTable("comments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyId: varchar("company_id").references(() => companies.id),
  text: text("text").notNull(),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

// Insert schemas
export const insertCompanySchema = createInsertSchema(companies).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  mobile: z.string().min(10, "Please enter a valid mobile number"),
  revenue: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Revenue must be a positive number"),
  ebit: z.string().refine((val) => !isNaN(Number(val)), "EBIT must be a valid number"),
});

export const insertCommentSchema = createInsertSchema(comments).omit({
  id: true,
  approved: true,
  createdAt: true,
});

// Types
export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type Company = typeof companies.$inferSelect;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type Comment = typeof comments.$inferSelect;
export type Competitor = typeof competitors.$inferSelect;
