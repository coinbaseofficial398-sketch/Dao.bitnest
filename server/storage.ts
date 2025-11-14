import {
  users,
  liquidityData,
  adminUsers,
  notifications,
  roiCalculations,
  transactions,
  type User,
  type InsertUser,
  type LiquidityData,
  type InsertLiquidityData,
  type AdminUser,
  type InsertAdminUser,
  type Notification,
  type InsertNotification,
  type RoiCalculation,
  type InsertRoiCalculation,
  type Transaction,
  type InsertTransaction,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";
import bcrypt from "bcrypt";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByWallet(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Liquidity operations
  getLiquidityData(contractAddress: string): Promise<LiquidityData | undefined>;
  updateLiquidityData(data: InsertLiquidityData): Promise<LiquidityData>;
  getLatestLiquidity(): Promise<LiquidityData | undefined>;
  
  // Admin operations
  getAdminUser(username: string): Promise<AdminUser | undefined>;
  createAdminUser(admin: InsertAdminUser): Promise<AdminUser>;
  verifyAdminPassword(username: string, password: string): Promise<boolean>;
  
  // Notification operations
  createNotification(notification: InsertNotification): Promise<Notification>;
  getRecentNotifications(limit?: number): Promise<Notification[]>;
  
  // ROI calculation operations
  saveRoiCalculation(calculation: InsertRoiCalculation): Promise<RoiCalculation>;
  getUserRoiCalculations(userId: string): Promise<RoiCalculation[]>;
  
  // Analytics
  getUserCount(): Promise<number>;
  getActiveUserCount(): Promise<number>;
  getDailyNewUsers(): Promise<number>;
  
  // Transaction operations
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getWalletTransactions(walletAddress: string): Promise<Transaction[]>;
  getTransactionByHash(txHash: string): Promise<Transaction | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByWallet(walletAddress: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.walletAddress, walletAddress));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Liquidity operations
  async getLiquidityData(contractAddress: string): Promise<LiquidityData | undefined> {
    const [data] = await db
      .select()
      .from(liquidityData)
      .where(eq(liquidityData.contractAddress, contractAddress))
      .orderBy(desc(liquidityData.timestamp))
      .limit(1);
    return data;
  }

  async updateLiquidityData(data: InsertLiquidityData): Promise<LiquidityData> {
    const [liquidityRecord] = await db.insert(liquidityData).values(data).returning();
    return liquidityRecord;
  }

  async getLatestLiquidity(): Promise<LiquidityData | undefined> {
    const [data] = await db
      .select()
      .from(liquidityData)
      .orderBy(desc(liquidityData.timestamp))
      .limit(1);
    return data;
  }

  // Admin operations
  async getAdminUser(username: string): Promise<AdminUser | undefined> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
    return admin;
  }

  async createAdminUser(admin: InsertAdminUser): Promise<AdminUser> {
    const hashedPassword = await bcrypt.hash(admin.password, 10);
    const [adminUser] = await db
      .insert(adminUsers)
      .values({ ...admin, password: hashedPassword })
      .returning();
    return adminUser;
  }

  async verifyAdminPassword(username: string, password: string): Promise<boolean> {
    const admin = await this.getAdminUser(username);
    if (!admin) return false;
    
    return await bcrypt.compare(password, admin.password);
  }

  // Notification operations
  async createNotification(notification: InsertNotification): Promise<Notification> {
    const [notif] = await db.insert(notifications).values(notification).returning();
    return notif;
  }

  async getRecentNotifications(limit: number = 10): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .orderBy(desc(notifications.sentAt))
      .limit(limit);
  }

  // ROI calculation operations
  async saveRoiCalculation(calculation: InsertRoiCalculation): Promise<RoiCalculation> {
    const [calc] = await db.insert(roiCalculations).values(calculation).returning();
    return calc;
  }

  async getUserRoiCalculations(userId: string): Promise<RoiCalculation[]> {
    return await db
      .select()
      .from(roiCalculations)
      .where(eq(roiCalculations.userId, userId))
      .orderBy(desc(roiCalculations.calculatedAt));
  }

  // Analytics
  async getUserCount(): Promise<number> {
    const [result] = await db.select({ count: sql`count(*)` }).from(users);
    return Number(result.count);
  }

  async getActiveUserCount(): Promise<number> {
    const [result] = await db
      .select({ count: sql`count(*)` })
      .from(users)
      .where(eq(users.isActive, true));
    return Number(result.count);
  }

  async getDailyNewUsers(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const [result] = await db
      .select({ count: sql`count(*)` })
      .from(users)
      .where(sql`${users.joinedAt} >= ${today}`);
    return Number(result.count);
  }

  // Transaction operations
  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [tx] = await db.insert(transactions).values(transaction).returning();
    return tx;
  }

  async getWalletTransactions(walletAddress: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.walletAddress, walletAddress))
      .orderBy(desc(transactions.createdAt));
  }

  async getTransactionByHash(txHash: string): Promise<Transaction | undefined> {
    const [tx] = await db.select().from(transactions).where(eq(transactions.txHash, txHash));
    return tx;
  }
}

export const storage = new DatabaseStorage();
