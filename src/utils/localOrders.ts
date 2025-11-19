// Local storage management for orders (no backend required)

export interface Order {
  id: string;
  userEmail: string;
  service: string;
  quantity: number;
  paperSize?: string;
  bindingType?: string;
  color?: string;
  details?: string;
  status: string;
  deliveryMethod?: 'pickup' | 'delivery';
  createdAt: string;
  updatedAt?: string;
  finishedAt?: string;
}

interface CreateOrderData {
  userEmail: string;
  service: string;
  quantity: number;
  paperSize?: string;
  bindingType?: string;
  color?: string;
  details?: string;
  deliveryMethod?: 'pickup' | 'delivery';
}

const ORDERS_KEY = "schoolman_orders";

// Get all orders from localStorage
function getAllOrders(): Order[] {
  const ordersJson = localStorage.getItem(ORDERS_KEY);
  if (!ordersJson) return [];
  try {
    return JSON.parse(ordersJson);
  } catch {
    return [];
  }
}

// Save all orders to localStorage
function saveAllOrders(orders: Order[]): void {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// Generate unique order ID
function generateOrderId(): string {
  return `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export const localOrders = {
  // Create a new order
  createOrder: async (orderData: CreateOrderData): Promise<{ success: boolean; order?: Order; error?: string }> => {
    try {
      const orders = getAllOrders();
      
      const newOrder: Order = {
        id: generateOrderId(),
        userEmail: orderData.userEmail,
        service: orderData.service,
        quantity: orderData.quantity || 1,
        paperSize: orderData.paperSize,
        bindingType: orderData.bindingType,
        color: orderData.color,
        details: orderData.details,
        status: "pending",
        deliveryMethod: orderData.deliveryMethod,
        createdAt: new Date().toISOString(),
      };

      orders.push(newOrder);
      saveAllOrders(orders);

      return { success: true, order: newOrder };
    } catch (error) {
      console.error("Create order error:", error);
      return { success: false, error: "Failed to create order" };
    }
  },

  // Get orders for a specific user
  getUserOrders: async (email: string): Promise<{ success: boolean; orders?: Order[]; error?: string }> => {
    try {
      const allOrders = getAllOrders();
      const userOrders = allOrders.filter(order => order.userEmail === email);
      
      // Sort by created date, newest first
      userOrders.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      return { success: true, orders: userOrders };
    } catch (error) {
      console.error("Get user orders error:", error);
      return { success: false, error: "Failed to fetch orders" };
    }
  },

  // Get all orders (admin only)
  getAllOrders: async (): Promise<{ success: boolean; orders?: Order[]; error?: string }> => {
    try {
      const allOrders = getAllOrders();
      
      // Sort by created date, newest first
      allOrders.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      return { success: true, orders: allOrders };
    } catch (error) {
      console.error("Get all orders error:", error);
      return { success: false, error: "Failed to fetch orders" };
    }
  },

  // Get all users (admin only)
  getAllUsers: async (): Promise<{ success: boolean; users?: any[]; error?: string }> => {
    try {
      const accountsJson = localStorage.getItem("schoolman_accounts");
      if (!accountsJson) {
        return { success: true, users: [] };
      }

      const accounts = JSON.parse(accountsJson);
      const users = Object.values(accounts).map((account: any) => ({
        email: account.email,
        name: account.name,
        role: account.role,
        phone: account.phone || '',
        createdAt: account.createdAt || new Date().toISOString(),
      }));

      return { success: true, users };
    } catch (error) {
      console.error("Get all users error:", error);
      return { success: false, error: "Failed to fetch users" };
    }
  },

  // Update order status (admin only)
  updateOrderStatus: async (orderId: string, status: string): Promise<{ success: boolean; order?: Order; error?: string }> => {
    try {
      const orders = getAllOrders();
      const orderIndex = orders.findIndex(order => order.id === orderId);

      if (orderIndex === -1) {
        return { success: false, error: "Order not found" };
      }

      const updateData: Partial<Order> = {
        status,
        updatedAt: new Date().toISOString(),
      };

      // If status is completed, set finishedAt timestamp
      if (status.toLowerCase() === 'completed') {
        updateData.finishedAt = new Date().toISOString();
      }

      orders[orderIndex] = {
        ...orders[orderIndex],
        ...updateData,
      };

      saveAllOrders(orders);

      return { success: true, order: orders[orderIndex] };
    } catch (error) {
      console.error("Update order status error:", error);
      return { success: false, error: "Failed to update order" };
    }
  },

  // Delete order (admin only)
  deleteOrder: async (orderId: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const orders = getAllOrders();
      const filteredOrders = orders.filter(order => order.id !== orderId);

      if (orders.length === filteredOrders.length) {
        return { success: false, error: "Order not found" };
      }

      saveAllOrders(filteredOrders);

      return { success: true };
    } catch (error) {
      console.error("Delete order error:", error);
      return { success: false, error: "Failed to delete order" };
    }
  },

  // Create user (admin only)
  createUser: async (userData: { name: string; email: string; role: string; phone?: string }): Promise<{ success: boolean; error?: string }> => {
    try {
      const accountsJson = localStorage.getItem("schoolman_accounts");
      const accounts = accountsJson ? JSON.parse(accountsJson) : {};

      // Check if user already exists
      if (accounts[userData.email]) {
        return { success: false, error: "User already exists" };
      }

      // Create new user
      accounts[userData.email] = {
        email: userData.email,
        name: userData.name,
        role: userData.role,
        phone: userData.phone || '',
        password: '', // Empty password - user should reset
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem("schoolman_accounts", JSON.stringify(accounts));

      return { success: true };
    } catch (error) {
      console.error("Create user error:", error);
      return { success: false, error: "Failed to create user" };
    }
  },

  // Update user (admin only)
  updateUser: async (email: string, userData: { name?: string; role?: string; phone?: string }): Promise<{ success: boolean; error?: string }> => {
    try {
      const accountsJson = localStorage.getItem("schoolman_accounts");
      if (!accountsJson) {
        return { success: false, error: "No accounts found" };
      }

      const accounts = JSON.parse(accountsJson);
      
      if (!accounts[email]) {
        return { success: false, error: "User not found" };
      }

      // Update user data
      accounts[email] = {
        ...accounts[email],
        ...userData,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem("schoolman_accounts", JSON.stringify(accounts));

      return { success: true };
    } catch (error) {
      console.error("Update user error:", error);
      return { success: false, error: "Failed to update user" };
    }
  },

  // Delete user (admin only)
  deleteUser: async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const accountsJson = localStorage.getItem("schoolman_accounts");
      if (!accountsJson) {
        return { success: false, error: "No accounts found" };
      }

      const accounts = JSON.parse(accountsJson);
      
      if (!accounts[email]) {
        return { success: false, error: "User not found" };
      }

      // Prevent deleting the current logged-in user
      const currentUser = localStorage.getItem("schoolman_user");
      if (currentUser) {
        const user = JSON.parse(currentUser);
        if (user.email === email) {
          return { success: false, error: "Cannot delete currently logged-in user" };
        }
      }

      delete accounts[email];
      localStorage.setItem("schoolman_accounts", JSON.stringify(accounts));

      return { success: true };
    } catch (error) {
      console.error("Delete user error:", error);
      return { success: false, error: "Failed to delete user" };
    }
  },
};