import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  walletAddress: text("wallet_address").notNull().unique(),
  email: text("email"),
  username: text("username"),
  joinedAt: timestamp("joined_at").defaultNow(),
  isActive: boolean("is_active").default(true),
});

export const liquidityData = pgTable("liquidity_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contractAddress: text("contract_address").notNull(),
  amount: numeric("amount", { precision: 20, scale: 2 }).notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  message: text("message").notNull(),
  sentBy: varchar("sent_by").references(() => adminUsers.id),
  sentAt: timestamp("sent_at").defaultNow(),
});

export const roiCalculations = pgTable("roi_calculations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  investment: numeric("investment", { precision: 20, scale: 2 }).notNull(),
  period: integer("period").notNull(),
  apy: numeric("apy", { precision: 5, scale: 2 }).notNull(),
  calculatedAt: timestamp("calculated_at").defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  fromAddress: text("from_address").notNull(),
  amount: numeric("amount", { precision: 20, scale: 8 }).notNull(),
  txHash: text("tx_hash").notNull().unique(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  walletAddress: true,
  email: true,
  username: true,
});

export const insertLiquidityDataSchema = createInsertSchema(liquidityData).pick({
  contractAddress: true,
  amount: true,
});

export const insertAdminUserSchema = createInsertSchema(adminUsers).pick({
  username: true,
  password: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).pick({
  message: true,
  sentBy: true,
});

export const insertRoiCalculationSchema = createInsertSchema(roiCalculations).pick({
  userId: true,
  investment: true,
  period: true,
  apy: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).pick({
  userId: true,
  fromAddress: true,
  amount: true,
  txHash: true,
  status: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LiquidityData = typeof liquidityData.$inferSelect;
export type InsertLiquidityData = z.infer<typeof insertLiquidityDataSchema>;
export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type RoiCalculation = typeof roiCalculations.$inferSelect;
export type InsertRoiCalculation = z.infer<typeof insertRoiCalculationSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
