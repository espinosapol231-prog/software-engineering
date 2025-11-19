-- ============================================================================
-- SCHOOLMAN PRINTING SYSTEM - DATABASE SCHEMA
-- ============================================================================
-- 
-- 🚀 QUICK SETUP INSTRUCTIONS:
-- 
-- 1. Go to: https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/sql
-- 2. Copy this ENTIRE file (select all with Ctrl+A / Cmd+A)
-- 3. Paste into the SQL Editor
-- 4. Click "Run" button
-- 5. Refresh your application
-- 
-- That's it! Your database is ready to use.
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_email TEXT NOT NULL,
  service TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  paper_size TEXT,
  binding_type TEXT,
  color TEXT,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE,
  finished_at TIMESTAMP WITH TIME ZONE,
  FOREIGN KEY (user_email) REFERENCES users(email) ON DELETE CASCADE
);

-- Pricing table
CREATE TABLE IF NOT EXISTS pricing (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  service_name TEXT NOT NULL,
  price_per_unit NUMERIC(10, 2) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_orders_user_email ON orders(user_email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- Insert default pricing data
INSERT INTO pricing (service_name, price_per_unit, description) VALUES
  ('Photocopying (B&W)', 1.00, 'Per page'),
  ('Photocopying (Color)', 5.00, 'Per page'),
  ('Lamination (A4)', 20.00, 'Per sheet'),
  ('Lamination (A3)', 30.00, 'Per sheet'),
  ('Bookbinding (Spiral)', 50.00, 'Per book'),
  ('Bookbinding (Hardcover)', 150.00, 'Per book'),
  ('Bookbinding (Perfect)', 100.00, 'Per book'),
  ('Risograph (Single Color)', 3.00, 'Per page'),
  ('Risograph (Multi Color)', 8.00, 'Per page')
ON CONFLICT DO NOTHING;

-- Create a function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pricing_updated_at
  BEFORE UPDATE ON pricing
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create a trigger to automatically set finished_at when status is completed
CREATE OR REPLACE FUNCTION set_finished_at()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
    NEW.finished_at = NOW();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_order_finished_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION set_finished_at();

-- Disable Row Level Security (RLS) for demo purposes
-- NOTE: In production, you should enable RLS and implement proper authentication
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE pricing DISABLE ROW LEVEL SECURITY;

-- Drop any existing policies (if re-running this script)
DROP POLICY IF EXISTS "Users can view their own data" ON users;
DROP POLICY IF EXISTS "Admins can insert users" ON users;
DROP POLICY IF EXISTS "Users can update their own data" ON users;
DROP POLICY IF EXISTS "Admins can delete users" ON users;
DROP POLICY IF EXISTS "Users can view their own orders" ON orders;
DROP POLICY IF EXISTS "Users can insert their own orders" ON orders;
DROP POLICY IF EXISTS "Admins can update orders" ON orders;
DROP POLICY IF EXISTS "Admins can delete orders" ON orders;
DROP POLICY IF EXISTS "Anyone can view pricing" ON pricing;
DROP POLICY IF EXISTS "Admins can manage pricing" ON pricing;

-- Create a view for order statistics
CREATE OR REPLACE VIEW order_statistics AS
SELECT
  COUNT(*) as total_orders,
  COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
  COUNT(CASE WHEN status = 'processing' THEN 1 END) as processing_orders,
  COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders,
  COUNT(DISTINCT user_email) as total_customers,
  DATE_TRUNC('day', created_at) as order_date
FROM orders
GROUP BY DATE_TRUNC('day', created_at)
ORDER BY order_date DESC;

-- Grant permissions
GRANT SELECT ON order_statistics TO authenticated;

-- Comments for documentation
COMMENT ON TABLE users IS 'Stores user account information including admins and regular users';
COMMENT ON TABLE orders IS 'Stores all printing service orders with tracking information';
COMMENT ON TABLE pricing IS 'Stores pricing information for all services';
COMMENT ON COLUMN orders.finished_at IS 'Automatically set when order status changes to completed';