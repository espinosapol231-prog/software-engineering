import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Helper function to hash passwords (simple hash for demo purposes)
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Initialize demo accounts
async function initializeDemoAccounts() {
  const adminExists = await kv.get("user:admin@schoolman.com");
  const userExists = await kv.get("user:user@school.edu");
  
  if (!adminExists) {
    const adminPassword = await hashPassword("admin123");
    await kv.set("user:admin@schoolman.com", {
      email: "admin@schoolman.com",
      password: adminPassword,
      name: "Admin User",
      role: "admin",
      createdAt: new Date().toISOString()
    });
    console.log("Demo admin account created");
  }
  
  if (!userExists) {
    const userPassword = await hashPassword("user123");
    await kv.set("user:user@school.edu", {
      email: "user@school.edu",
      password: userPassword,
      name: "Demo User",
      role: "user",
      createdAt: new Date().toISOString()
    });
    console.log("Demo user account created");
  }
}

// Initialize on startup
initializeDemoAccounts();

// Health check endpoint
app.get("/make-server-f83483ba/health", (c) => {
  return c.json({ status: "ok" });
});

// Register new user
app.post("/make-server-f83483ba/register", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name } = body;

    if (!email || !password || !name) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Check if user already exists
    const existingUser = await kv.get(`user:${email}`);
    if (existingUser) {
      return c.json({ error: "User already exists" }, 400);
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    const userData = {
      email,
      password: hashedPassword,
      name,
      role: "user",
      createdAt: new Date().toISOString()
    };

    await kv.set(`user:${email}`, userData);

    // Return user without password
    const { password: _, ...userWithoutPassword } = userData;
    return c.json({ 
      success: true, 
      user: userWithoutPassword 
    });
  } catch (error) {
    console.error("Registration error:", error);
    return c.json({ error: "Registration failed" }, 500);
  }
});

// Login user
app.post("/make-server-f83483ba/login", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    console.log(`Login attempt for email: ${email}`);

    if (!email || !password) {
      console.log("Login error: Missing email or password");
      return c.json({ error: "Missing email or password" }, 400);
    }

    // Get user from database
    const user = await kv.get(`user:${email}`);
    if (!user) {
      console.log(`Login error: User not found for email: ${email}`);
      return c.json({ error: "Invalid credentials" }, 401);
    }

    console.log(`User found: ${email}, role: ${user.role}`);

    // Verify password
    const hashedPassword = await hashPassword(password);
    if (user.password !== hashedPassword) {
      console.log(`Login error: Invalid password for email: ${email}`);
      return c.json({ error: "Invalid credentials" }, 401);
    }

    console.log(`Login successful for: ${email}, role: ${user.role}`);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return c.json({ 
      success: true, 
      user: userWithoutPassword 
    });
  } catch (error) {
    console.error("Login error - exception caught:", error);
    return c.json({ error: "Login failed" }, 500);
  }
});

// Create new order
app.post("/make-server-f83483ba/orders", async (c) => {
  try {
    const body = await c.req.json();
    const { userEmail, service, quantity, paperSize, bindingType, color, details } = body;

    if (!userEmail || !service) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Generate order ID
    const orderId = `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const orderData = {
      id: orderId,
      userEmail,
      service,
      quantity: quantity || 1,
      paperSize,
      bindingType,
      color,
      details,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    await kv.set(`order:${orderId}`, orderData);

    return c.json({ 
      success: true, 
      order: orderData 
    });
  } catch (error) {
    console.error("Order creation error:", error);
    return c.json({ error: "Failed to create order" }, 500);
  }
});

// Get orders for a user
app.get("/make-server-f83483ba/orders/:email", async (c) => {
  try {
    const email = c.req.param("email");
    
    // Get all orders with this user's email
    const allOrders = await kv.getByPrefix("order:");
    const userOrders = allOrders.filter((order: any) => order.userEmail === email);
    
    // Sort by created date, newest first
    userOrders.sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return c.json({ 
      success: true, 
      orders: userOrders 
    });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

// Get all orders (admin only)
app.get("/make-server-f83483ba/admin/orders", async (c) => {
  try {
    const allOrders = await kv.getByPrefix("order:");
    
    // Sort by created date, newest first
    allOrders.sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return c.json({ 
      success: true, 
      orders: allOrders 
    });
  } catch (error) {
    console.error("Error fetching all orders:", error);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

// Get all users (admin only)
app.get("/make-server-f83483ba/admin/users", async (c) => {
  try {
    const allUsers = await kv.getByPrefix("user:");
    
    // Remove passwords from response
    const usersWithoutPasswords = allUsers.map((user: any) => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });

    return c.json({ 
      success: true, 
      users: usersWithoutPasswords 
    });
  } catch (error) {
    console.error("Error fetching all users:", error);
    return c.json({ error: "Failed to fetch users" }, 500);
  }
});

// Update order status (admin only)
app.put("/make-server-f83483ba/orders/:orderId/status", async (c) => {
  try {
    const orderId = c.req.param("orderId");
    const body = await c.req.json();
    const { status } = body;

    if (!status) {
      return c.json({ error: "Missing status" }, 400);
    }

    const order = await kv.get(`order:${orderId}`);
    if (!order) {
      return c.json({ error: "Order not found" }, 404);
    }

    const updatedOrder = {
      ...order,
      status,
      updatedAt: new Date().toISOString()
    };

    await kv.set(`order:${orderId}`, updatedOrder);

    return c.json({ 
      success: true, 
      order: updatedOrder 
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    return c.json({ error: "Failed to update order status" }, 500);
  }
});

// Delete order (admin only)
app.delete("/make-server-f83483ba/orders/:orderId", async (c) => {
  try {
    const orderId = c.req.param("orderId");

    const order = await kv.get(`order:${orderId}`);
    if (!order) {
      return c.json({ error: "Order not found" }, 404);
    }

    await kv.del(`order:${orderId}`);

    return c.json({ 
      success: true, 
      message: "Order deleted successfully" 
    });
  } catch (error) {
    console.error("Error deleting order:", error);
    return c.json({ error: "Failed to delete order" }, 500);
  }
});

Deno.serve(app.fetch);