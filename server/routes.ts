import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Middleware to mock authentication for this demo
  // In a real app, this would be handled by Passport session
  app.use(async (req, res, next) => {
    // Check if we have a demo user
    let user = await storage.getUserByUsername("demo");
    if (!user) {
      user = await storage.createUser({
        username: "demo",
        balance: "50.00"
      });
    }
    // Attach demo user id to request for use in routes
    (req as any).user = user;
    next();
  });

  app.get(api.user.get.path, async (req, res) => {
    const user = (req as any).user;
    // Refresh user from DB to get latest balance
    const freshUser = await storage.getUser(user.id);
    res.json(freshUser);
  });

  app.get(api.categories.list.path, async (req, res) => {
    const categories = await storage.getCategories();
    res.json(categories);
  });

  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.get(api.orders.list.path, async (req, res) => {
    const user = (req as any).user;
    const orders = await storage.getOrders(user.id);
    res.json(orders);
  });

  app.post(api.orders.create.path, async (req, res) => {
    try {
      const user = (req as any).user;
      const input = api.orders.create.input.parse(req.body);
      
      const service = await storage.getService(input.serviceId);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }

      // Calculate charge: (Quantity * Rate) / 1000
      const charge = (input.quantity * Number(service.rate) / 1000).toFixed(2);
      
      // Check balance
      if (Number(user.balance) < Number(charge)) {
        return res.status(400).json({ message: "Insufficient balance" });
      }

      // Create order
      const order = await storage.createOrder({
        ...input,
        userId: user.id,
        charge,
        status: "pending"
      });

      // Deduct balance
      const newBalance = (Number(user.balance) - Number(charge)).toFixed(2);
      await storage.updateUserBalance(user.id, newBalance);

      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data function
  await seedData();

  return httpServer;
}

async function seedData() {
  const categories = await storage.getCategories();
  if (categories.length === 0) {
    console.log("Seeding data...");
    
    const cat1 = await storage.createCategory({ name: "Instagram", sortOrder: 1 });
    const cat2 = await storage.createCategory({ name: "TikTok", sortOrder: 2 });
    const cat3 = await storage.createCategory({ name: "YouTube", sortOrder: 3 });

    await storage.createService({
      categoryId: cat1.id,
      name: "Instagram Followers [Real] [Max 10K]",
      type: "default",
      rate: "1.50",
      min: 10,
      max: 10000
    });
    
    await storage.createService({
      categoryId: cat1.id,
      name: "Instagram Likes [Fast]",
      type: "default",
      rate: "0.50",
      min: 50,
      max: 20000
    });

    await storage.createService({
      categoryId: cat2.id,
      name: "TikTok Views [Instant]",
      type: "default",
      rate: "0.01",
      min: 1000,
      max: 1000000
    });
    
    await storage.createService({
      categoryId: cat3.id,
      name: "YouTube Subscribers [Refill]",
      type: "default",
      rate: "15.00",
      min: 100,
      max: 5000
    });
    
    console.log("Seeding completed.");
  }
}
