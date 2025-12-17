import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertLiquidityDataSchema, insertNotificationSchema, insertRoiCalculationSchema, insertTransactionSchema } from "@shared/schema";
import { z } from "zod";
import nodemailer from "nodemailer";

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'bitnest.finance@gmail.com',
    pass: process.env.EMAIL_PASS || 'default_pass'
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByWallet(userData.walletAddress);
      if (existingUser) {
        return res.json(existingUser);
      }
      
      const user = await storage.createUser(userData);
      
      // Send email notification about new user
      try {
        await transporter.sendMail({
          from: 'bitnest.finance@gmail.com',
          to: 'bitnest.finance@gmail.com',
          subject: 'New BitNest User Connected',
          text: `New user connected with wallet: ${userData.walletAddress}`,
          html: `<p>New user connected with wallet: <strong>${userData.walletAddress}</strong></p>`
        });
      } catch (emailError) {
        console.error('Email notification failed:', emailError);
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(400).json({ message: "Failed to create user" });
    }
  });

  app.get("/api/users/:walletAddress", async (req, res) => {
    try {
      const user = await storage.getUserByWallet(req.params.walletAddress);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Liquidity routes
  app.get("/api/liquidity/latest", async (req, res) => {
    try {
      const liquidity = await storage.getLatestLiquidity();
      if (!liquidity) {
        return res.json({
          contractAddress: "0x92b7807bF19b7DDdf89b706143896d05228f3121",
          amount: "34506096",
          timestamp: new Date()
        });
      }
      res.json(liquidity);
    } catch (error) {
      console.error("Error fetching liquidity:", error);
      res.json({
        contractAddress: "0x92b7807bF19b7DDdf89b706143896d05228f3121",
        amount: "34506096",
        timestamp: new Date()
      });
    }
  });

  app.post("/api/liquidity", async (req, res) => {
    try {
      const liquidityData = insertLiquidityDataSchema.parse(req.body);
      const data = await storage.updateLiquidityData(liquidityData);
      res.json(data);
    } catch (error) {
      console.error("Error updating liquidity:", error);
      res.status(400).json({ message: "Failed to update liquidity data" });
    }
  });

  // Admin routes
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
      }
      
      const isValid = await storage.verifyAdminPassword(username, password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      const admin = await storage.getAdminUser(username);
      res.json({ success: true, admin: { id: admin?.id, username: admin?.username } });
    } catch (error) {
      console.error("Error during admin login:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.get("/api/admin/analytics", async (req, res) => {
    try {
      const [totalUsers, activeUsers, dailyNewUsers] = await Promise.all([
        storage.getUserCount(),
        storage.getActiveUserCount(),
        storage.getDailyNewUsers()
      ]);
      
      res.json({
        totalUsers,
        activeUsers,
        dailyNewUsers
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  app.post("/api/admin/notifications", async (req, res) => {
    try {
      const notificationData = insertNotificationSchema.parse(req.body);
      const notification = await storage.createNotification(notificationData);
      
      // Here you would typically broadcast to all connected users
      // For now, we'll just save it to the database
      
      res.json(notification);
    } catch (error) {
      console.error("Error sending notification:", error);
      res.status(400).json({ message: "Failed to send notification" });
    }
  });

  app.get("/api/notifications", async (req, res) => {
    try {
      const notifications = await storage.getRecentNotifications(10);
      res.json(notifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  // ROI Calculator routes
  app.post("/api/roi/calculate", async (req, res) => {
    try {
      const calculationData = insertRoiCalculationSchema.parse(req.body);
      const calculation = await storage.saveRoiCalculation(calculationData);
      
      // Calculate ROI
      const { investment, period, apy } = calculation;
      const dailyRate = Number(apy) / 365 / 100;
      const dailyReturn = Number(investment) * dailyRate;
      const monthlyReturn = dailyReturn * 30;
      const yearlyReturn = Number(investment) * (Number(apy) / 100);
      const totalValue = Number(investment) + (dailyReturn * Number(period));
      
      res.json({
        calculation,
        results: {
          dailyReturn: dailyReturn.toFixed(2),
          monthlyReturn: monthlyReturn.toFixed(2),
          yearlyReturn: yearlyReturn.toFixed(2),
          totalValue: totalValue.toFixed(2)
        }
      });
    } catch (error) {
      console.error("Error calculating ROI:", error);
      res.status(400).json({ message: "Failed to calculate ROI" });
    }
  });

  // Transaction routes
  app.post("/api/transactions", async (req, res) => {
    try {
      const transactionData = insertTransactionSchema.parse(req.body);
      
      const existingTx = await storage.getTransactionByHash(transactionData.txHash);
      if (existingTx) {
        return res.json(existingTx);
      }
      
      const transaction = await storage.createTransaction(transactionData);
      
      try {
        await transporter.sendMail({
          from: 'bitnest.finance@gmail.com',
          to: 'bitnest.finance@gmail.com',
          subject: 'New USDT Transaction on BitNest',
          text: `New USDT transaction:\nFrom: ${transactionData.walletAddress}\nAmount: ${transactionData.amount} USDT\nTx Hash: ${transactionData.txHash}`,
          html: `
            <h2>New USDT Transaction</h2>
            <p><strong>From:</strong> ${transactionData.walletAddress}</p>
            <p><strong>Amount:</strong> ${transactionData.amount} USDT</p>
            <p><strong>Tx Hash:</strong> <a href="https://bscscan.com/tx/${transactionData.txHash}">${transactionData.txHash}</a></p>
            <p><strong>Status:</strong> ${transactionData.status}</p>
          `
        });
      } catch (emailError) {
        console.error('Email notification failed:', emailError);
      }
      
      res.json(transaction);
    } catch (error) {
      console.error("Error creating transaction:", error);
      res.status(400).json({ message: "Failed to create transaction" });
    }
  });

  app.get("/api/transactions/wallet/:walletAddress", async (req, res) => {
    try {
      const transactions = await storage.getWalletTransactions(req.params.walletAddress);
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  app.get("/api/transactions/hash/:txHash", async (req, res) => {
    try {
      const transaction = await storage.getTransactionByHash(req.params.txHash);
      if (!transaction) {
        return res.status(404).json({ message: "Transaction not found" });
      }
      res.json(transaction);
    } catch (error) {
      console.error("Error fetching transaction:", error);
      res.status(500).json({ message: "Failed to fetch transaction" });
    }
  });

  // Initialize default admin user
  (async () => {
    try {
      const existingAdmin = await storage.getAdminUser('admin');
      if (!existingAdmin) {
        await storage.createAdminUser({
          username: 'admin',
          password: 'bitnest2024'
        });
        console.log('Default admin user created: admin/bitnest2024');
      }
    } catch (error) {
      console.error('Error creating default admin:', error);
    }
  })();

  const httpServer = createServer(app);
  return httpServer;
}
