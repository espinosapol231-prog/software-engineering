import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://cdmrcktlgyncrddqjyab.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNkbXJja3RsZ3luY3JkZHFqeWFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2MTc5ODEsImV4cCI6MjA3ODE5Mzk4MX0.2TYmLPaH65a6zllnCMwjGUJh18hE5ky_F2gHrZQiJX0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          role: 'admin' | 'user';
          phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          role?: 'admin' | 'user';
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          role?: 'admin' | 'user';
          phone?: string | null;
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_email: string;
          service: string;
          quantity: number;
          paper_size: string | null;
          binding_type: string | null;
          color: string | null;
          details: string | null;
          status: string;
          created_at: string;
          updated_at: string | null;
          finished_at: string | null;
        };
        Insert: {
          id?: string;
          user_email: string;
          service: string;
          quantity?: number;
          paper_size?: string | null;
          binding_type?: string | null;
          color?: string | null;
          details?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string | null;
          finished_at?: string | null;
        };
        Update: {
          id?: string;
          user_email?: string;
          service?: string;
          quantity?: number;
          paper_size?: string | null;
          binding_type?: string | null;
          color?: string | null;
          details?: string | null;
          status?: string;
          updated_at?: string | null;
          finished_at?: string | null;
        };
      };
      pricing: {
        Row: {
          id: string;
          service_name: string;
          price_per_unit: number;
          description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          service_name: string;
          price_per_unit: number;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          service_name?: string;
          price_per_unit?: number;
          description?: string | null;
          updated_at?: string;
        };
      };
    };
  };
}
