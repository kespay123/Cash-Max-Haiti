import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  phone: text("phone"),
  phoneVerified: boolean("phone_verified").notNull().default(false),
  verificationCode: text("verification_code"),
  codeExpiresAt: timestamp("code_expires_at"),
  sendAttempts: text("send_attempts").notNull().default("0"),
  lastSendAttempt: timestamp("last_send_attempt"),
  verifyAttempts: text("verify_attempts").notNull().default("0"),
  lastVerifyAttempt: timestamp("last_verify_attempt"),
  balance: decimal("balance", { precision: 12, scale: 2 }).notNull().default("0.00"),
  verified: boolean("verified").notNull().default(false),
  isAdmin: boolean("is_admin").notNull().default(false),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  type: text("type").notNull(), // 'gaming', 'exchange', 'transfer', 'add_money', 'withdraw'
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  commission: decimal("commission", { precision: 12, scale: 2 }).notNull().default("0.00"),
  status: text("status").notNull().default("pending"), // 'pending', 'completed', 'failed'
  method: text("method"), // payment/withdrawal method
  details: jsonb("details"), // game, recipient info, etc.
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

export const commissionSettings = pgTable("commission_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull().unique(), // 'gaming', 'exchange', 'transfer', 'payment'
  rate: decimal("rate", { precision: 5, scale: 2 }).notNull(), // percentage
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

export const paymentMethods = pgTable("payment_methods", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'deposit', 'withdrawal', 'both'
  enabled: boolean("enabled").notNull().default(true),
  icon: text("icon").notNull(),
  settings: jsonb("settings"), // method-specific settings
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const adminCommissions = pgTable("admin_commissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  transactionId: varchar("transaction_id").notNull().references(() => transactions.id),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  balance: true,
  verified: true,
  isAdmin: true,
  phoneVerified: true,
  verificationCode: true,
  codeExpiresAt: true,
  sendAttempts: true,
  lastSendAttempt: true,
  verifyAttempts: true,
  lastVerifyAttempt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCommissionSettingSchema = createInsertSchema(commissionSettings).omit({
  id: true,
  updatedAt: true,
});

export const insertPaymentMethodSchema = createInsertSchema(paymentMethods).omit({
  id: true,
  createdAt: true,
});

export const insertAdminCommissionSchema = createInsertSchema(adminCommissions).omit({
  id: true,
  createdAt: true,
});

// User profile update schema
export const updateUserProfileSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(50, "Username must not exceed 50 characters").optional(),
  email: z.string().email("Please enter a valid email address").optional(),
}).refine(
  (data) => data.username !== undefined || data.email !== undefined,
  {
    message: "At least one field (username or email) is required",
    path: ["username", "email"],
  }
);

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type CommissionSetting = typeof commissionSettings.$inferSelect;
export type InsertCommissionSetting = z.infer<typeof insertCommissionSettingSchema>;
export type PaymentMethod = typeof paymentMethods.$inferSelect;
export type InsertPaymentMethod = z.infer<typeof insertPaymentMethodSchema>;
export type AdminCommission = typeof adminCommissions.$inferSelect;
export type InsertAdminCommission = z.infer<typeof insertAdminCommissionSchema>;
export type UpdateUserProfile = z.infer<typeof updateUserProfileSchema>;

// Phone verification schemas
export const phoneVerificationSchema = z.object({
  phone: z.string().min(8, "Phone number must be at least 8 digits").max(20, "Phone number too long"),
});

export const verifyCodeSchema = z.object({
  code: z.string().length(6, "Verification code must be 6 digits"),
});

export type PhoneVerification = z.infer<typeof phoneVerificationSchema>;
export type VerifyCode = z.infer<typeof verifyCodeSchema>;
