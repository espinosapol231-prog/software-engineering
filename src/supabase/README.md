# Supabase Database Setup for Schoolman Printing System

## 🎉 Your Project is Already Configured!

Your Supabase project is ready to use with the following credentials:

- **Project URL**: `https://cdmrcktlgyncrddqjyab.supabase.co`
- **Anon Key**: Already integrated in the application
- **Database Password**: `Pol123###09776`
- **Dashboard**: [Open Supabase Dashboard](https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab)

## Overview
This directory contains the SQL schema and configuration for integrating Schoolman Printing System with Supabase.

## ⚡ Quick Setup (Just One Step!)

### 1. Run the SQL Schema
1. Go to your [Supabase SQL Editor](https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/sql)
2. Copy the entire contents of `schema.sql` from this directory
3. Paste it into the SQL Editor
4. Click "Run" to execute the schema

**That's it!** Your database is now ready to use.

### 2. What Gets Created

The schema automatically creates:
- **users** table - Stores user accounts
- **orders** table - Stores printing orders
- **pricing** table - Stores service pricing
- Indexes for query optimization
- Row Level Security (RLS) policies
- Triggers for automatic timestamp updates
- Views for statistics

### 3. Demo Accounts

The application includes two demo accounts:

**Admin Account:**
- Email: `admin@schoolman.com`
- Password: `admin123`
- Role: Admin (Full access)

**User Account:**
- Email: `user@school.edu`
- Password: `user123`
- Role: User (Limited access)

These accounts will be automatically synced to Supabase when you first log in!

### 4. Database Tables

#### Users Table
- `id` (UUID) - Primary key
- `email` (TEXT) - User email (unique)
- `name` (TEXT) - User full name
- `role` (TEXT) - Either 'admin' or 'user'
- `phone` (TEXT) - Phone number
- `created_at` (TIMESTAMP) - Account creation date
- `updated_at` (TIMESTAMP) - Last update date

#### Orders Table
- `id` (UUID) - Primary key
- `user_email` (TEXT) - Foreign key to users
- `service` (TEXT) - Service type (Photocopying, Lamination, etc.)
- `quantity` (INTEGER) - Number of copies/items
- `paper_size` (TEXT) - Paper size (A4, A3, etc.)
- `binding_type` (TEXT) - Binding type (Spiral, Hardcover, etc.)
- `color` (TEXT) - Color option (B&W, Color)
- `details` (TEXT) - Additional notes
- `status` (TEXT) - Order status (pending, processing, completed)
- `created_at` (TIMESTAMP) - Order creation date
- `updated_at` (TIMESTAMP) - Last status update
- `finished_at` (TIMESTAMP) - Auto-set when completed

#### Pricing Table
- `id` (UUID) - Primary key
- `service_name` (TEXT) - Service name
- `price_per_unit` (NUMERIC) - Price per unit
- `description` (TEXT) - Price description
- `created_at` (TIMESTAMP) - Record creation date
- `updated_at` (TIMESTAMP) - Last update date

### 5. Security Features

#### Row Level Security (RLS)
**IMPORTANT**: RLS is currently **DISABLED** to work with the demo authentication system.

For production use:
- Enable RLS on all tables
- Implement Supabase Auth instead of demo authentication
- Use the RLS policies included in the schema comments

#### Automatic Features
- **Auto-timestamps**: `updated_at` automatically updates on record changes
- **Auto-finish**: `finished_at` automatically sets when order status becomes 'completed'
- **Referential integrity**: Foreign keys ensure data consistency

### 6. Integration Status

✅ **Supabase is Now Active!**

The application has been updated to use Supabase for:
- ✅ User authentication and management
- ✅ Order creation and tracking
- ✅ Pricing management
- ✅ Database backups
- ✅ Real-time data synchronization

**Hybrid Mode:** The app maintains localStorage for authentication while using Supabase for all data storage. This provides the best of both worlds!

### 7. Sample Queries

View all orders:
```sql
SELECT * FROM orders ORDER BY created_at DESC;
```

Get order statistics:
```sql
SELECT * FROM order_statistics;
```

Find pending orders:
```sql
SELECT * FROM orders WHERE status = 'pending';
```

Get user order count:
```sql
SELECT user_email, COUNT(*) as order_count 
FROM orders 
GROUP BY user_email 
ORDER BY order_count DESC;
```

### 8. Backup and Restore

#### Create Backup
The admin dashboard includes a backup feature that exports all data to JSON.

#### Restore from SQL
You can also use Supabase's built-in backup features:
1. Go to Database → Backups in your Supabase dashboard
2. Enable daily backups
3. Download backups as needed

### 9. Migration from Local Storage

To migrate existing local storage data to Supabase:

1. Use the admin dashboard's backup feature to export local data
2. Transform the JSON to SQL INSERT statements
3. Run the INSERT statements in Supabase SQL Editor

### 10. Troubleshooting

**Issue**: RLS policies preventing access
- **Solution**: Check that your JWT includes the correct email and role claims

**Issue**: Connection timeout
- **Solution**: Verify your Supabase URL and API key are correct

**Issue**: Foreign key constraint errors
- **Solution**: Ensure users exist before creating orders for them

## Support

For more information:
- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
