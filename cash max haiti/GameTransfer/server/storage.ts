import { 
  type User, 
  type InsertUser, 
  type Transaction, 
  type InsertTransaction,
  type CommissionSetting,
  type InsertCommissionSetting,
  type PaymentMethod,
  type InsertPaymentMethod,
  type AdminCommission,
  type InsertAdminCommission
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getDefaultUser(): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(id: string, amount: string): Promise<User>;
  updateUser(id: string, updates: Partial<Pick<User, 'username' | 'email'>>): Promise<User>;
  
  // Phone Verification
  updateUserPhone(id: string, phone: string, hashedVerificationCode: string, expiresAt: Date): Promise<User>;
  verifyUserPhone(id: string, code: string): Promise<User | null>;
  clearVerificationCode(id: string): Promise<User>;
  canSendCode(id: string): Promise<{ allowed: boolean; attemptsLeft: number; cooldownEnds?: Date }>;
  canVerifyCode(id: string): Promise<{ allowed: boolean; attemptsLeft: number }>;
  incrementSendAttempt(id: string): Promise<void>;
  incrementVerifyAttempt(id: string): Promise<void>;
  resetVerifyAttempts(id: string): Promise<void>;
  
  // Transactions
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  getUserTransactions(userId: string): Promise<Transaction[]>;
  updateTransactionStatus(id: string, status: string): Promise<Transaction>;
  
  // Commission Settings
  getCommissionSettings(): Promise<CommissionSetting[]>;
  getCommissionSetting(type: string): Promise<CommissionSetting | undefined>;
  updateCommissionSetting(setting: InsertCommissionSetting): Promise<CommissionSetting>;
  
  // Payment Methods
  getPaymentMethods(): Promise<PaymentMethod[]>;
  getPaymentMethod(id: string): Promise<PaymentMethod | undefined>;
  createPaymentMethod(method: InsertPaymentMethod): Promise<PaymentMethod>;
  
  // Admin Commissions
  createAdminCommission(commission: InsertAdminCommission): Promise<AdminCommission>;
  getAdminCommissions(): Promise<AdminCommission[]>;
  getTotalCommissions(): Promise<string>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private transactions: Map<string, Transaction>;
  private commissionSettings: Map<string, CommissionSetting>;
  private paymentMethods: Map<string, PaymentMethod>;
  private adminCommissions: Map<string, AdminCommission>;

  constructor() {
    this.users = new Map();
    this.transactions = new Map();
    this.commissionSettings = new Map();
    this.paymentMethods = new Map();
    this.adminCommissions = new Map();
    
    this.initializeDefaults();
  }

  private initializeDefaults() {
    // Default commission settings
    const defaultCommissions = [
      { id: randomUUID(), type: "gaming", rate: "3.00", updatedAt: new Date() },
      { id: randomUUID(), type: "exchange", rate: "2.00", updatedAt: new Date() },
      { id: randomUUID(), type: "transfer", rate: "2.50", updatedAt: new Date() },
      { id: randomUUID(), type: "payment", rate: "1.50", updatedAt: new Date() },
    ];
    
    defaultCommissions.forEach(setting => {
      this.commissionSettings.set(setting.type, setting);
    });

    // Default payment methods
    const defaultPaymentMethods = [
      { id: randomUUID(), name: "Credit Card", type: "both", enabled: true, icon: "fas fa-credit-card", settings: {}, createdAt: new Date() },
      { id: randomUUID(), name: "PayPal", type: "both", enabled: true, icon: "fab fa-paypal", settings: {}, createdAt: new Date() },
      { id: randomUUID(), name: "Bank Account", type: "both", enabled: true, icon: "fas fa-university", settings: {}, createdAt: new Date() },
      { id: randomUUID(), name: "Moncash", type: "both", enabled: true, icon: "fas fa-mobile-alt", settings: {}, createdAt: new Date() },
      { id: randomUUID(), name: "Natcash", type: "both", enabled: true, icon: "fas fa-wallet", settings: {}, createdAt: new Date() },
      { id: randomUUID(), name: "Zelle", type: "both", enabled: true, icon: "fas fa-exchange-alt", settings: {}, createdAt: new Date() },
    ];

    defaultPaymentMethods.forEach(method => {
      this.paymentMethods.set(method.id, method);
    });

    // Create default admin user
    const adminUser: User = {
      id: randomUUID(),
      username: "admin",
      email: "admin@cashmax.ht",
      password: "hashed_password", // In real app, this would be properly hashed
      balance: "0.00",
      phone: null,
      phoneVerified: false,
      verificationCode: null,
      codeExpiresAt: null,
      sendAttempts: "0",
      lastSendAttempt: null,
      verifyAttempts: "0",
      lastVerifyAttempt: null,
      verified: true,
      isAdmin: true,
      createdAt: new Date(),
    };
    this.users.set(adminUser.id, adminUser);

    // Create default user
    const defaultUser: User = {
      id: randomUUID(),
      username: "jean_baptiste",
      email: "jean@example.com",
      password: "hashed_password",
      balance: "15420.50",
      phone: null,
      phoneVerified: false,
      verificationCode: null,
      codeExpiresAt: null,
      sendAttempts: "0",
      lastSendAttempt: null,
      verifyAttempts: "0",
      lastVerifyAttempt: null,
      verified: true,
      isAdmin: false,
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getDefaultUser(): Promise<User | undefined> {
    // Return the first non-admin user for demo purposes
    return Array.from(this.users.values()).find(user => !user.isAdmin);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      balance: "0.00", 
      verified: false, 
      isAdmin: false,
      phone: insertUser.phone || null,
      phoneVerified: false,
      verificationCode: null,
      codeExpiresAt: null,
      sendAttempts: "0",
      lastSendAttempt: null,
      verifyAttempts: "0",
      lastVerifyAttempt: null,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserBalance(id: string, amount: string): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    
    const updatedUser = { ...user, balance: amount };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUser(id: string, updates: Partial<Pick<User, 'username' | 'email'>>): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("Update failed");
    
    // Check for duplicate username if updating - use generic error to prevent enumeration
    if (updates.username && updates.username !== user.username) {
      const existingUser = await this.getUserByUsername(updates.username);
      if (existingUser) throw new Error("Update failed");
    }
    
    // Check for duplicate email if updating - use generic error to prevent enumeration
    if (updates.email && updates.email !== user.email) {
      const existingUser = await this.getUserByEmail(updates.email);
      if (existingUser) throw new Error("Update failed");
    }
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUserPhone(id: string, phone: string, verificationCode: string, expiresAt: Date): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    
    const updatedUser = { 
      ...user, 
      phone, 
      phoneVerified: false, 
      verificationCode, 
      codeExpiresAt: expiresAt 
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async verifyUserPhone(id: string, code: string): Promise<User | null> {
    const user = this.users.get(id);
    if (!user || !user.verificationCode || !user.codeExpiresAt) {
      return null;
    }
    
    // Check if code expired
    if (new Date() > user.codeExpiresAt) {
      return null;
    }
    
    // Note: Code verification is now handled in routes.ts with proper hashing
    // This method is called after successful verification to mark phone as verified
    const updatedUser = { 
      ...user, 
      phoneVerified: true, 
      verificationCode: null, 
      codeExpiresAt: null,
      verifyAttempts: "0",
      lastVerifyAttempt: null
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async clearVerificationCode(id: string): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    
    const updatedUser = { 
      ...user, 
      verificationCode: null, 
      codeExpiresAt: null 
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      status: insertTransaction.status || "pending",
      commission: insertTransaction.commission || "0.00",
      method: insertTransaction.method || null,
      details: insertTransaction.details || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async getUserTransactions(userId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(transaction => transaction.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updateTransactionStatus(id: string, status: string): Promise<Transaction> {
    const transaction = this.transactions.get(id);
    if (!transaction) throw new Error("Transaction not found");
    
    const updatedTransaction = { ...transaction, status, updatedAt: new Date() };
    this.transactions.set(id, updatedTransaction);
    return updatedTransaction;
  }

  async getCommissionSettings(): Promise<CommissionSetting[]> {
    return Array.from(this.commissionSettings.values());
  }

  async getCommissionSetting(type: string): Promise<CommissionSetting | undefined> {
    return this.commissionSettings.get(type);
  }

  async updateCommissionSetting(setting: InsertCommissionSetting): Promise<CommissionSetting> {
    const existing = this.commissionSettings.get(setting.type);
    const updated: CommissionSetting = {
      id: existing?.id || randomUUID(),
      ...setting,
      updatedAt: new Date(),
    };
    this.commissionSettings.set(setting.type, updated);
    return updated;
  }

  async getPaymentMethods(): Promise<PaymentMethod[]> {
    return Array.from(this.paymentMethods.values());
  }

  async getPaymentMethod(id: string): Promise<PaymentMethod | undefined> {
    return this.paymentMethods.get(id);
  }

  async createPaymentMethod(insertMethod: InsertPaymentMethod): Promise<PaymentMethod> {
    const id = randomUUID();
    const method: PaymentMethod = {
      ...insertMethod,
      id,
      enabled: insertMethod.enabled ?? true,
      settings: insertMethod.settings || null,
      createdAt: new Date(),
    };
    this.paymentMethods.set(id, method);
    return method;
  }

  async createAdminCommission(insertCommission: InsertAdminCommission): Promise<AdminCommission> {
    const id = randomUUID();
    const commission: AdminCommission = {
      ...insertCommission,
      id,
      createdAt: new Date(),
    };
    this.adminCommissions.set(id, commission);
    return commission;
  }

  async getAdminCommissions(): Promise<AdminCommission[]> {
    return Array.from(this.adminCommissions.values());
  }

  async getTotalCommissions(): Promise<string> {
    const total = Array.from(this.adminCommissions.values())
      .reduce((sum, commission) => sum + parseFloat(commission.amount), 0);
    return total.toFixed(2);
  }

  async canSendCode(id: string): Promise<{ allowed: boolean; attemptsLeft: number; cooldownEnds?: Date }> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error("User not found");
    }

    const now = new Date();
    const sendAttempts = parseInt(user.sendAttempts || "0");
    const maxSendAttempts = 3;
    const cooldownMinutes = 10;

    // Reset attempts if cooldown period has passed
    if (user.lastSendAttempt) {
      const cooldownEnd = new Date(user.lastSendAttempt.getTime() + cooldownMinutes * 60 * 1000);
      if (now >= cooldownEnd) {
        // Reset attempts after cooldown
        const updatedUser = { ...user, sendAttempts: "0", lastSendAttempt: null };
        this.users.set(id, updatedUser);
        return { allowed: true, attemptsLeft: maxSendAttempts };
      }
      
      // Still in cooldown
      if (sendAttempts >= maxSendAttempts) {
        return { allowed: false, attemptsLeft: 0, cooldownEnds: cooldownEnd };
      }
    }

    return { 
      allowed: sendAttempts < maxSendAttempts, 
      attemptsLeft: maxSendAttempts - sendAttempts 
    };
  }

  async canVerifyCode(id: string): Promise<{ allowed: boolean; attemptsLeft: number }> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error("User not found");
    }

    const verifyAttempts = parseInt(user.verifyAttempts || "0");
    const maxVerifyAttempts = 5;

    return { 
      allowed: verifyAttempts < maxVerifyAttempts, 
      attemptsLeft: maxVerifyAttempts - verifyAttempts 
    };
  }

  async incrementSendAttempt(id: string): Promise<void> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error("User not found");
    }

    const sendAttempts = parseInt(user.sendAttempts || "0") + 1;
    const updatedUser = { 
      ...user, 
      sendAttempts: sendAttempts.toString(), 
      lastSendAttempt: new Date() 
    };
    this.users.set(id, updatedUser);
  }

  async incrementVerifyAttempt(id: string): Promise<void> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error("User not found");
    }

    const verifyAttempts = parseInt(user.verifyAttempts || "0") + 1;
    const updatedUser = { 
      ...user, 
      verifyAttempts: verifyAttempts.toString(), 
      lastVerifyAttempt: new Date() 
    };
    this.users.set(id, updatedUser);
  }

  async resetVerifyAttempts(id: string): Promise<void> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser = { 
      ...user, 
      verifyAttempts: "0",
      lastVerifyAttempt: null
    };
    this.users.set(id, updatedUser);
  }
}

export const storage = new MemStorage();
