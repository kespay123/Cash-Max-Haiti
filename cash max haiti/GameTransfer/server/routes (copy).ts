import type { Express } from "express";
import { createServer, type Server } from "http";
import { randomBytes, scrypt, randomInt } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import {
  insertTransactionSchema,
  insertCommissionSettingSchema,
  updateUserProfileSchema,
  phoneVerificationSchema,
  verifyCodeSchema,
} from "@shared/schema";
import {
  createPaypalOrder,
  capturePaypalOrder,
  loadPaypalDefault,
} from "./paypal";

// Secure password and code hashing utilities
const scryptAsync = promisify(scrypt);

async function hashPassword(password: string): Promise<string> {
  // Generate a unique salt for each password
  const salt = randomBytes(32).toString("hex");
  // Hash the password with the salt using scrypt
  const hash = (await scryptAsync(password, salt, 64)) as Buffer;
  // Return salt:hash format for storage
  return `${salt}:${hash.toString("hex")}`;
}

async function verifyPassword(
  password: string,
  storedPassword: string,
): Promise<boolean> {
  const [salt, hash] = storedPassword.split(":");
  if (!salt || !hash) {
    return false; // Invalid stored password format
  }
  // Hash the input password with the stored salt
  const hashedInput = (await scryptAsync(password, salt, 64)) as Buffer;
  return hash === hashedInput.toString("hex");
}

// Secure verification code hashing
async function hashVerificationCode(code: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const hash = (await scryptAsync(code, salt, 32)) as Buffer;
  return `${salt}:${hash.toString("hex")}`;
}

async function verifyVerificationCode(
  code: string,
  storedHash: string,
): Promise<boolean> {
  const [salt, hash] = storedHash.split(":");
  if (!salt || !hash) {
    return false;
  }
  const hashedInput = (await scryptAsync(code, salt, 32)) as Buffer;
  return hash === hashedInput.toString("hex");
}

export async function registerRoutes(app: Express): Promise<Server> {
  // PayPal routes
  app.get("/api/paypal/setup", async (req, res) => {
    await loadPaypalDefault(req, res);
  });

  app.post("/api/paypal/order", async (req, res) => {
    await createPaypalOrder(req, res);
  });

  app.post("/api/paypal/order/:orderID/capture", async (req, res) => {
    await capturePaypalOrder(req, res);
  });

  // PayPal routes for client compatibility
  app.get("/setup", async (req, res) => {
    await loadPaypalDefault(req, res);
  });

  app.post("/order", async (req, res) => {
    await createPaypalOrder(req, res);
  });

  app.post("/order/:orderID/capture", async (req, res) => {
    await capturePaypalOrder(req, res);
  });

  // Contact/Support routes
  app.post("/api/contact", async (req, res) => {
    try {
      const {
        type,
        name,
        email,
        phone,
        subject,
        message,
        priority,
        timestamp,
      } = req.body;

      console.log(`📞 New support message from ${name} (${email}):`, {
        subject,
        priority,
        timestamp,
      });

      // In a real app, you would save this to database and send email/notification
      const supportMessage = {
        id: Date.now().toString(),
        type: type || "support",
        name,
        email,
        phone,
        subject,
        message,
        priority: priority || "medium",
        status: "received",
        timestamp: timestamp || new Date().toISOString(),
        assignedTo: null,
        response: null,
      };

      // For demo, we'll just log it and return success
      console.log("Support message saved:", supportMessage);

      res.json({
        success: true,
        id: supportMessage.id,
        message:
          "Your message has been received. We'll respond within 24 hours.",
        estimatedResponse:
          priority === "urgent"
            ? "15-30 minutes"
            : priority === "high"
              ? "30 minutes - 2 hours"
              : priority === "medium"
                ? "2-24 hours"
                : "24-48 hours",
      });
    } catch (error) {
      console.error("Error processing contact message:", error);
      res.status(500).json({ error: "Failed to process contact message" });
    }
  });

  // Registration route
  app.post("/api/register", async (req, res) => {
    try {
      const { username, email, password } = req.body;

      // Basic validation
      if (!username || !email || !password) {
        return res.status(400).json({ error: "All fields are required" });
      }

      if (username.length < 3 || username.length > 50) {
        return res
          .status(400)
          .json({ error: "Username must be between 3 and 50 characters" });
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res
          .status(400)
          .json({ error: "Please enter a valid email address" });
      }

      if (password.length < 6) {
        return res
          .status(400)
          .json({ error: "Password must be at least 6 characters long" });
      }

      // Check if username already exists
      const existingUserByUsername = await storage.getUserByUsername(username);
      if (existingUserByUsername) {
        return res.status(400).json({ error: "Username already exists" });
      }

      // Check if email already exists
      const existingUserByEmail = await storage.getUserByEmail(email);
      if (existingUserByEmail) {
        return res.status(400).json({ error: "Email already exists" });
      }

      // Secure password hashing with scrypt and unique salt
      const hashedPassword = await hashPassword(password);

      // Create user
      const newUser = await storage.createUser({
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password: hashedPassword,
      });

      // Don't send password in response
      const { password: _, ...userResponse } = newUser;

      console.log(`✅ New user registered: ${username} (${email})`);

      res.status(201).json({
        success: true,
        message: "Account created successfully",
        user: userResponse,
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ error: "Registration failed. Please try again." });
    }
  });

  // Phone verification routes
  app.post("/api/phone/send-code", async (req, res) => {
    try {
      // Get current user (in a real app, this would be from auth token)
      const currentUser = await storage.getDefaultUser();
      if (!currentUser) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      // Check rate limiting before proceeding
      const sendLimits = await storage.canSendCode(currentUser.id);
      if (!sendLimits.allowed) {
        const cooldownMessage = sendLimits.cooldownEnds
          ? `Too many attempts. Try again after ${sendLimits.cooldownEnds.toLocaleTimeString()}`
          : `Too many attempts. Please wait before trying again.`;
        return res.status(429).json({
          error: cooldownMessage,
          attemptsLeft: sendLimits.attemptsLeft,
        });
      }

      // Validate request body
      const validationResult = phoneVerificationSchema.safeParse(req.body);
      if (!validationResult.success) {
        const errorMessage =
          validationResult.error.issues[0]?.message || "Invalid phone number";
        return res.status(400).json({ error: errorMessage });
      }

      const { phone } = validationResult.data;

      // Generate cryptographically secure 6-digit verification code
      const verificationCode = randomInt(100000, 1000000).toString();

      // Hash the verification code before storage
      const hashedCode = await hashVerificationCode(verificationCode);

      // Set expiration time (10 minutes from now)
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 10);

      // Update user with phone and hashed verification code
      await storage.updateUserPhone(
        currentUser.id,
        phone,
        hashedCode,
        expiresAt,
      );

      // Increment send attempt counter
      await storage.incrementSendAttempt(currentUser.id);

      // Log securely without exposing the code
      console.log(
        `📱 Verification code sent to ${phone.slice(-4)} for user ${currentUser.username} (expires at ${expiresAt.toISOString()})`,
      );

      // Response without code disclosure (only for development mode)
      const response: any = {
        success: true,
        message: "Verification code sent to your phone",
        expiresAt: expiresAt.toISOString(),
        attemptsLeft: sendLimits.attemptsLeft - 1,
      };

      // Only include code in development mode for testing
      if (process.env.NODE_ENV === "development") {
        response.devCode = verificationCode;
      }

      res.json(response);
    } catch (error) {
      console.error("Send code error:", error);
      res.status(500).json({ error: "Failed to send verification code" });
    }
  });

  app.post("/api/phone/verify", async (req, res) => {
    try {
      // Get current user (in a real app, this would be from auth token)
      const currentUser = await storage.getDefaultUser();
      if (!currentUser) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      // Check rate limiting for verification attempts
      const verifyLimits = await storage.canVerifyCode(currentUser.id);
      if (!verifyLimits.allowed) {
        return res.status(429).json({
          error: "Too many verification attempts. Please request a new code.",
          attemptsLeft: verifyLimits.attemptsLeft,
        });
      }

      // Validate request body
      const validationResult = verifyCodeSchema.safeParse(req.body);
      if (!validationResult.success) {
        const errorMessage =
          validationResult.error.issues[0]?.message ||
          "Invalid verification code";
        return res.status(400).json({ error: errorMessage });
      }

      const { code } = validationResult.data;

      // Get user data to check for stale codes and perform verification
      const user = await storage.getUser(currentUser.id);
      if (!user || !user.verificationCode || !user.codeExpiresAt) {
        return res.status(400).json({
          error: "No verification code found. Please request a new code.",
        });
      }

      // Clean up stale/expired codes
      if (new Date() > user.codeExpiresAt) {
        await storage.clearVerificationCode(currentUser.id);
        return res.status(400).json({
          error: "Verification code has expired. Please request a new code.",
        });
      }

      // Verify the hashed code
      const isValidCode = await verifyVerificationCode(
        code,
        user.verificationCode,
      );

      if (!isValidCode) {
        // Increment failed verify attempt
        await storage.incrementVerifyAttempt(currentUser.id);

        const remainingAttempts = verifyLimits.attemptsLeft - 1;
        return res.status(400).json({
          error: "Invalid verification code",
          attemptsLeft: remainingAttempts,
        });
      }

      // Successfully verified - mark phone as verified and reset attempts
      const verifiedUser = await storage.verifyUserPhone(currentUser.id, code);
      await storage.resetVerifyAttempts(currentUser.id);

      console.log(
        `✅ Phone verified for user: ${verifiedUser?.username} (${verifiedUser?.phone?.slice(-4)})`,
      );

      // Remove sensitive data from response
      if (verifiedUser) {
        const {
          password,
          verificationCode: _,
          codeExpiresAt: __,
          sendAttempts: ___,
          lastSendAttempt: ____,
          verifyAttempts: _____,
          lastVerifyAttempt: ______,
          ...userResponse
        } = verifiedUser;

        res.json({
          success: true,
          message: "Phone number verified successfully",
          user: userResponse,
        });
      } else {
        res.status(500).json({ error: "Verification failed" });
      }
    } catch (error) {
      console.error("Verify code error:", error);
      res.status(500).json({ error: "Verification failed" });
    }
  });

  // User profile routes
  app.put("/api/user/:id", async (req, res) => {
    try {
      const { id } = req.params;

      // Authorization: Get the current user (for demo, this is the default user)
      const currentUser = await storage.getDefaultUser();
      if (!currentUser) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      // Check if user is trying to update their own profile
      if (id !== currentUser.id) {
        return res
          .status(403)
          .json({ error: "You can only update your own profile" });
      }

      // Validate request body with Zod
      const validationResult = updateUserProfileSchema.safeParse(req.body);
      if (!validationResult.success) {
        const errorMessage =
          validationResult.error.issues[0]?.message || "Invalid input";
        return res.status(400).json({ error: errorMessage });
      }

      const updates = validationResult.data;
      const updatedUser = await storage.updateUser(id, updates);

      // Remove password from response
      const { password, ...userWithoutPassword } = updatedUser;
      res.json({ success: true, user: userWithoutPassword });
    } catch (error) {
      console.error("Error updating user profile:", error);
      // Generic error message to prevent user enumeration
      res
        .status(400)
        .json({ error: "Profile update failed. Please try again." });
    }
  });

  // User routes
  app.get("/api/user/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      // Don't send password
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.get("/api/user", async (req, res) => {
    try {
      // Return the current user (for demo, this is the default non-admin user)
      const user = await storage.getDefaultUser();
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  // Transaction routes
  app.post("/api/transactions", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.parse(req.body);

      // Calculate commission
      const commissionSetting = await storage.getCommissionSetting(
        validatedData.type,
      );
      const commissionRate = commissionSetting
        ? parseFloat(commissionSetting.rate)
        : 2.5;
      const commission = (
        (parseFloat(validatedData.amount) * commissionRate) /
        100
      ).toFixed(2);

      const transaction = await storage.createTransaction({
        ...validatedData,
        commission,
      });

      // Create admin commission record
      await storage.createAdminCommission({
        transactionId: transaction.id,
        amount: commission,
      });

      // Update user balance based on transaction type
      if (validatedData.type === "add_money") {
        const user = await storage.getUser(validatedData.userId);
        if (user) {
          const newBalance = (
            parseFloat(user.balance) + parseFloat(validatedData.amount)
          ).toFixed(2);
          await storage.updateUserBalance(validatedData.userId, newBalance);
        }
      } else if (
        ["withdraw", "gaming", "transfer"].includes(validatedData.type)
      ) {
        const user = await storage.getUser(validatedData.userId);
        if (user) {
          const totalDeduction =
            parseFloat(validatedData.amount) + parseFloat(commission);
          const newBalance = (
            parseFloat(user.balance) - totalDeduction
          ).toFixed(2);
          if (parseFloat(newBalance) >= 0) {
            await storage.updateUserBalance(validatedData.userId, newBalance);
          } else {
            return res.status(400).json({ error: "Insufficient balance" });
          }
        }
      }

      res.json(transaction);
    } catch (error) {
      console.error("Transaction creation error:", error);
      res.status(400).json({ error: "Invalid transaction data" });
    }
  });

  app.get("/api/transactions/:userId", async (req, res) => {
    try {
      const transactions = await storage.getUserTransactions(req.params.userId);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get transactions" });
    }
  });

  app.put("/api/transactions/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      const transaction = await storage.updateTransactionStatus(
        req.params.id,
        status,
      );
      res.json(transaction);
    } catch (error) {
      res.status(400).json({ error: "Failed to update transaction status" });
    }
  });

  // Commission settings routes
  app.get("/api/commission-settings", async (req, res) => {
    try {
      const settings = await storage.getCommissionSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to get commission settings" });
    }
  });

  app.put("/api/commission-settings", async (req, res) => {
    try {
      const validatedData = insertCommissionSettingSchema.parse(req.body);
      const setting = await storage.updateCommissionSetting(validatedData);
      res.json(setting);
    } catch (error) {
      res.status(400).json({ error: "Invalid commission setting data" });
    }
  });

  // Payment methods routes
  app.get("/api/payment-methods", async (req, res) => {
    try {
      const methods = await storage.getPaymentMethods();
      res.json(methods);
    } catch (error) {
      res.status(500).json({ error: "Failed to get payment methods" });
    }
  });

  // Admin routes
  app.get("/api/admin/commissions", async (req, res) => {
    try {
      const commissions = await storage.getAdminCommissions();
      const total = await storage.getTotalCommissions();
      res.json({ commissions, total });
    } catch (error) {
      res.status(500).json({ error: "Failed to get admin commissions" });
    }
  });

  app.get("/api/admin/stats", async (req, res) => {
    try {
      const totalCommissions = await storage.getTotalCommissions();
      // For demo purposes, return mock stats
      res.json({
        totalCommissions,
        transactionsToday: 1245,
        activeUsers: 8492,
        systemStatus: "Operasyonèl",
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get admin stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
