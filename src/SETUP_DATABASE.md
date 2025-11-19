# Database Setup Instructions

## Quick Setup

To set up the Schoolman Printing System database in Supabase, follow these steps:

### 1. Access Supabase SQL Editor

1. Go to your Supabase project: https://cdmrcktlgyncrddqjyab.supabase.co
2. Log in to your Supabase dashboard
3. Click on **SQL Editor** in the left sidebar
4. Click **New Query**

### 2. Run the Schema

Copy the entire contents of `/supabase/schema.sql` and paste it into the SQL Editor, then click **Run**.

This will create:
- ✅ `users` table
- ✅ `orders` table  
- ✅ `pricing` table
- ✅ Indexes for performance
- ✅ Triggers for auto-updating timestamps
- ✅ Default pricing data
- ✅ Helper functions

### 3. Verify Tables Created

After running the schema, you can verify the tables were created:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
```

You should see: `users`, `orders`, and `pricing`

### 4. Insert Demo Users (Optional)

If you want to test with some demo users in the database:

```sql
INSERT INTO users (email, name, role, phone) VALUES
  ('admin@schoolman.com', 'Admin User', 'admin', '+1-555-0100'),
  ('user@school.edu', 'Student User', 'user', '+1-555-0101')
ON CONFLICT (email) DO NOTHING;
```

### 5. Insert Demo Orders (Optional)

```sql
INSERT INTO orders (user_email, service, quantity, paper_size, status, details) VALUES
  ('user@school.edu', 'Photocopying', 100, 'A4', 'pending', 'Black and white copies for thesis'),
  ('user@school.edu', 'Bookbinding', 1, 'A4', 'completed', 'Spiral binding for research paper')
ON CONFLICT DO NOTHING;
```

## Important Notes

### Row Level Security (RLS)

The schema has RLS **disabled** to work with the demo authentication system. In a production environment with real Supabase Auth, you should:

1. Enable RLS on all tables
2. Set up proper authentication policies
3. Use Supabase Auth for user management

### Connection Details

Your Supabase connection is configured in `/utils/supabaseClient.ts`:

- **Project URL**: https://cdmrcktlgyncrddqjyab.supabase.co
- **Anon Key**: Already configured in the code

## Troubleshooting

### "Could not find the table 'public.orders'"

This error means the tables haven't been created yet. Run the schema.sql file in the SQL Editor.

### "Row Level Security policy violation"

This means RLS is still enabled. Make sure you ran the updated schema that disables RLS.

### "Permission denied"

Make sure you're using the correct API key in `/utils/supabaseClient.ts`. The anon key should allow read/write access when RLS is disabled.

## Testing

After setup, you can test the database connection:

1. Log in with demo credentials:
   - Admin: `admin@schoolman.com` / `admin123`
   - User: `user@school.edu` / `user123`

2. Try creating an order from the user dashboard

3. Check the admin dashboard to see if orders appear

4. Verify data in Supabase:
   - Go to **Table Editor** in Supabase dashboard
   - Click on `orders` table to view all orders

## Schema Updates

If you need to make changes to the schema:

1. Edit `/supabase/schema.sql`
2. Run the updated SQL in Supabase SQL Editor
3. Tables use `CREATE TABLE IF NOT EXISTS` so they won't duplicate

## Need Help?

- Check Supabase docs: https://supabase.com/docs
- Review the integration docs: `/INTEGRATION_CHANGES.md`
- Check the Supabase setup guide: `/SUPABASE_SETUP.md`
