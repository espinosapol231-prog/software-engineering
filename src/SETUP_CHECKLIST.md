# ✅ Setup Checklist

**Follow this checklist to set up your Schoolman Printing System**

---

## 📋 Initial Setup

### Step 1: Database Setup (REQUIRED)
- [ ] Open Supabase SQL Editor: https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/sql
- [ ] Open `/supabase/schema.sql` from this project
- [ ] Copy ALL the SQL code (175 lines)
- [ ] Paste into Supabase SQL Editor
- [ ] Click "Run" button
- [ ] Wait for success confirmation
- [ ] See ✅ message: "Success. No rows returned"

### Step 2: Verify Database
- [ ] Go to Supabase Table Editor: https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/editor
- [ ] Confirm table `users` exists
- [ ] Confirm table `orders` exists
- [ ] Confirm table `pricing` exists
- [ ] Click on `pricing` table
- [ ] Verify 9 rows of default pricing data

### Step 3: Test Application
- [ ] Refresh your browser (F5)
- [ ] No console errors showing "table not found"
- [ ] Application loads without database errors

---

## 🧪 Testing Admin Account

### Step 4: Admin Login
- [ ] Click "Sign In" button
- [ ] Enter email: `admin@schoolman.com`
- [ ] Enter password: `admin123`
- [ ] Click "Sign In"
- [ ] Admin Dashboard loads successfully

### Step 5: Admin Dashboard Features
- [ ] Overview tab shows statistics (0s are OK)
- [ ] Orders tab loads (empty is OK)
- [ ] Users tab loads (shows admin user)
- [ ] Settings tab loads with pricing

### Step 6: Admin User Management
- [ ] Click Users tab
- [ ] Click "+ Add User" button
- [ ] Fill in test user details
- [ ] Click "Create User"
- [ ] New user appears in table
- [ ] Click "View" (eye icon) on user
- [ ] User details dialog shows correctly
- [ ] Click "Edit" (pencil icon) on user
- [ ] Can modify user details
- [ ] Changes save successfully

### Step 7: Admin Pricing Management
- [ ] Click Settings tab
- [ ] See pricing table with 9 items
- [ ] Click "Edit" on any service
- [ ] Can modify price
- [ ] Can modify description
- [ ] Save changes successfully

---

## 👤 Testing User Account

### Step 8: User Login
- [ ] Log out from admin (if logged in)
- [ ] Click "Sign In" button
- [ ] Enter email: `user@school.edu`
- [ ] Enter password: `user123`
- [ ] Click "Sign In"
- [ ] User Dashboard loads successfully

### Step 9: Create Test Order
- [ ] Click "New Order" button
- [ ] Select service (e.g., "Photocopying")
- [ ] Enter quantity (e.g., 50)
- [ ] Select paper size (e.g., "A4")
- [ ] Select color (e.g., "Black & White")
- [ ] Add details/notes
- [ ] Click "Submit Order"
- [ ] Success message appears
- [ ] Order appears in "My Orders" table

### Step 10: View Order Status
- [ ] Order shows status "Pending"
- [ ] Order ID is visible
- [ ] Created date is today's date
- [ ] All order details are correct

---

## 🔄 Testing Admin Order Management

### Step 11: Switch to Admin
- [ ] Log out from user account
- [ ] Log in as admin (`admin@schoolman.com` / `admin123`)
- [ ] Go to Orders tab
- [ ] See the test order from user account

### Step 12: Update Order Status
- [ ] Find the test order
- [ ] Click status dropdown
- [ ] Change to "Processing"
- [ ] Order status updates
- [ ] Change to "Completed"
- [ ] "Finished Date" column populates automatically
- [ ] Status shows "Completed"

### Step 13: Delete Order (Optional)
- [ ] Click trash icon on test order
- [ ] Confirm deletion
- [ ] Order removed from list
- [ ] Success message shows

---

## 💾 Testing Backup Feature

### Step 14: Create Backup
- [ ] Go to Settings tab
- [ ] Scroll to "System Backup" section
- [ ] Click "Create Backup Now"
- [ ] Download starts automatically
- [ ] File named `schoolman-backup-YYYY-MM-DD.json`
- [ ] Open file - contains JSON data
- [ ] Backup includes orders, users, pricing

---

## 🔍 Verification in Supabase

### Step 15: Check Supabase Dashboard
- [ ] Open Supabase Table Editor
- [ ] Click `orders` table
- [ ] See orders created from app
- [ ] Click `users` table
- [ ] See users (admin and user accounts)
- [ ] Click `pricing` table
- [ ] See 9 pricing records

### Step 16: Test Direct SQL Query
- [ ] Open Supabase SQL Editor
- [ ] Run: `SELECT * FROM orders;`
- [ ] See orders data
- [ ] Run: `SELECT * FROM users;`
- [ ] See users data
- [ ] Run: `SELECT COUNT(*) FROM orders WHERE status = 'completed';`
- [ ] See count of completed orders

---

## 📱 Mobile Responsiveness

### Step 17: Test Mobile View
- [ ] Open browser DevTools (F12)
- [ ] Click device toolbar (mobile icon)
- [ ] Select iPhone or Android device
- [ ] Site is responsive
- [ ] All features work on mobile
- [ ] Forms are easy to use
- [ ] Tables scroll horizontally if needed

---

## 🎨 Visual Testing

### Step 18: Check UI Elements
- [ ] Gradients appear correctly
- [ ] Colors are vibrant (purple, blue, pink)
- [ ] Buttons have hover effects
- [ ] Cards have shadows
- [ ] Icons display properly
- [ ] Loading states work (spinners)
- [ ] Toasts/notifications appear

---

## 🔒 Security Testing

### Step 19: Test Role Access
- [ ] Log in as user
- [ ] Cannot see other users' orders (only own)
- [ ] Cannot access admin features
- [ ] Cannot modify pricing
- [ ] Log in as admin
- [ ] Can see all orders
- [ ] Can manage all users
- [ ] Can modify pricing

---

## ✨ Final Checks

### Step 20: Complete Testing
- [ ] No console errors
- [ ] All features work as expected
- [ ] Data persists after refresh
- [ ] Can log in/out multiple times
- [ ] Both user types work correctly
- [ ] Database updates in real-time

### Step 21: Documentation Review
- [ ] Read README.md for overview
- [ ] Reviewed SUPABASE_SETUP.md
- [ ] Understand how to use features
- [ ] Know where to find help

---

## 🎉 Setup Complete!

If all checkboxes are checked, congratulations! Your Schoolman Printing System is fully set up and working.

### What You've Accomplished:
✅ Database configured in Supabase  
✅ Application connected to database  
✅ Admin account tested  
✅ User account tested  
✅ Order creation working  
✅ Order management working  
✅ User management working  
✅ Backup system working  
✅ UI responsive and beautiful  
✅ Data persisting correctly  

---

## 📚 Next Steps

Now you can:
1. **Customize**: Update pricing, colors, services
2. **Use**: Create real orders and manage users
3. **Monitor**: Check Supabase dashboard for data
4. **Backup**: Regular backups of your data
5. **Extend**: Add new features as needed

---

## 🆘 If Something Failed

**Check these:**
- [ ] Schema was run completely (all 175 lines)
- [ ] Using exact login credentials
- [ ] Browser cache cleared
- [ ] Supabase project is active
- [ ] Internet connection stable

**Get Help:**
- Check browser console (F12) for errors
- Review troubleshooting in START_HERE.md
- Verify database in Supabase Table Editor
- Re-run schema if tables are missing

---

**Checklist Version**: 1.0  
**Last Updated**: November 2025

*Print this checklist or keep it open while setting up!*
