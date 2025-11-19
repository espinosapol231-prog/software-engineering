import { supabase } from './supabaseClient';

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
  createdAt: string;
  updatedAt?: string;
  finishedAt?: string;
}

export interface User {
  id?: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  phone?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Pricing {
  id: string;
  serviceName: string;
  pricePerUnit: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

// Orders API
export const ordersAPI = {
  async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) {
    const { data, error } = await supabase
      .from('orders')
      .insert([{
        user_email: orderData.userEmail,
        service: orderData.service,
        quantity: orderData.quantity,
        paper_size: orderData.paperSize,
        binding_type: orderData.bindingType,
        color: orderData.color,
        details: orderData.details,
        status: 'pending',
      }])
      .select()
      .single();

    if (error) return { success: false, error: error.message };
    return { success: true, order: data };
  },

  async getUserOrders(email: string) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_email', email)
      .order('created_at', { ascending: false });

    if (error) return { success: false, error: error.message };
    return { success: true, orders: data };
  },

  async getAllOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return { success: false, error: error.message };
    return { success: true, orders: data };
  },

  async updateOrderStatus(orderId: string, status: string) {
    const updateData: any = {
      status,
      updated_at: new Date().toISOString(),
    };

    // If status is completed, set finished_at
    if (status.toLowerCase() === 'completed') {
      updateData.finished_at = new Date().toISOString();
    }

    const { data, error } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', orderId)
      .select()
      .single();

    if (error) return { success: false, error: error.message };
    return { success: true, order: data };
  },

  async deleteOrder(orderId: string) {
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', orderId);

    if (error) return { success: false, error: error.message };
    return { success: true };
  },
};

// Users API
export const usersAPI = {
  async getAllUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return { success: false, error: error.message };
    return { success: true, users: data };
  },

  async createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) {
    const { data, error } = await supabase
      .from('users')
      .insert([{
        email: userData.email,
        name: userData.name,
        role: userData.role || 'user',
        phone: userData.phone,
      }])
      .select()
      .single();

    if (error) {
      // Check if it's a unique constraint violation
      if (error.code === '23505') {
        return { success: false, error: 'An account with this email already exists' };
      }
      return { success: false, error: error.message };
    }
    return { success: true, user: data };
  },

  async updateUser(userId: string, userData: Partial<User>) {
    const { data, error } = await supabase
      .from('users')
      .update({
        ...userData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) return { success: false, error: error.message };
    return { success: true, user: data };
  },

  async deleteUser(userId: string) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId);

    if (error) return { success: false, error: error.message };
    return { success: true };
  },

  async getUserByEmail(email: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    // If error is "no rows found", return success with no user
    if (error && error.code !== 'PGRST116') {
      return { success: false, error: error.message };
    }
    
    return { success: true, user: data };
  },
};

// Pricing API
export const pricingAPI = {
  async getAllPricing() {
    const { data, error } = await supabase
      .from('pricing')
      .select('*')
      .order('service_name', { ascending: true });

    if (error) return { success: false, error: error.message };
    return { success: true, pricing: data };
  },

  async updatePricing(pricingId: string, priceData: Partial<Pricing>) {
    const { data, error } = await supabase
      .from('pricing')
      .update({
        ...priceData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', pricingId)
      .select()
      .single();

    if (error) return { success: false, error: error.message };
    return { success: true, pricing: data };
  },

  async createPricing(priceData: Omit<Pricing, 'id' | 'createdAt' | 'updatedAt'>) {
    const { data, error } = await supabase
      .from('pricing')
      .insert([{
        service_name: priceData.serviceName,
        price_per_unit: priceData.pricePerUnit,
        description: priceData.description,
      }])
      .select()
      .single();

    if (error) return { success: false, error: error.message };
    return { success: true, pricing: data };
  },
};

// System Backup API
export const backupAPI = {
  async createBackup() {
    try {
      // Fetch all data
      const [ordersRes, usersRes, pricingRes] = await Promise.all([
        ordersAPI.getAllOrders(),
        usersAPI.getAllUsers(),
        pricingAPI.getAllPricing(),
      ]);

      const backup = {
        timestamp: new Date().toISOString(),
        orders: ordersRes.orders || [],
        users: usersRes.users || [],
        pricing: pricingRes.pricing || [],
      };

      // Create a downloadable backup file
      const backupJSON = JSON.stringify(backup, null, 2);
      const blob = new Blob([backupJSON], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `schoolman-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};