# 🚀 Quick Start Guide

## Fix "Could not find table" Errors

If you're seeing errors like:
- `Failed to load orders: Could not find the table 'public.orders'`
- `Failed to load users: Could not find the table 'public.users'`

**Follow these 3 simple steps:**

---

## Step 1️⃣: Open Supabase SQL Editor

Click this link to open your Supabase SQL Editor:

👉 **https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/sql**

(You'll need to log in to Supabase first)

---

## Step 2️⃣: Copy and Run the Schema

1. **Open the file** `/supabase/schema.sql` in your project

2. **Copy ALL the SQL code** (from line 1 to the end)

3. **Paste it** into the SQL Editor in Supabase

4. **Click the "Run" button** (or press Ctrl+Enter)

5. **Wait** for the success message

---

## Step 3️⃣: Verify It Worked

After running the schema, verify the tables were created:

1. Go to **Table Editor** in Supabase:
   👉 https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/editor

2. You should see these tables:
   - ✅ `users`
   - ✅ `orders`
   - ✅ `pricing`

3. The `pricing` table should have 9 rows of default pricing data

---

## ✅ Done! Now Test Your App

1. **Refresh your application** in the browser

2. **Log in** with demo credentials:
   - **Admin**: `admin@schoolman.com` / `admin123`
   - **User**: `user@school.edu` / `user123`

3. **Test the features**:
   - Users can create orders
   - Admins can view all orders
   - Data is now stored in Supabase!

---

## 🎯 What Just Happened?

You just created a PostgreSQL database in the cloud with:

- **3 tables**: users, orders, pricing
- **Auto-updating timestamps**: created_at, updated_at, finished_at
- **Data validation**: Foreign keys and constraints
- **Performance indexes**: For fast queries
- **Default pricing**: 9 printing services with prices

---

## 📖 Need More Help?

- **Detailed Setup**: See `/SETUP_DATABASE.md`
- **Integration Info**: See `/INTEGRATION_CHANGES.md`
- **Supabase Guide**: See `/SUPABASE_SETUP.md`

---

## 🐛 Still Having Issues?

### Error: "permission denied for schema public"
**Fix**: Make sure you're logged into the correct Supabase account

### Error: "relation already exists"
**Fix**: Tables are already created! Just refresh your app

### Error: "JWT claims missing"
**Fix**: This is expected - we're using demo auth, not Supabase Auth

### Orders/Users still not loading?
**Fix**: 
1. Check browser console for detailed error messages
2. Verify you ran the ENTIRE schema.sql file
3. Make sure RLS is disabled (it should be in the updated schema)

---

## 💡 Pro Tips

- The database is persistent - data won't be lost on refresh
- You can view/edit data directly in Supabase Table Editor
- Backup feature in admin dashboard will download all data as JSON
- The schema automatically tracks when orders are completed

---

**That's it! You're ready to use the Schoolman Printing System! 🎉**
