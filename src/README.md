# 🎓 Schoolman Printing System

A modern, full-stack web application for managing institutional printing services including photocopying, lamination, bookbinding, and risograph printing.

---

## ⚡ Quick Start - Fix Database Errors

**Seeing "Could not find table" errors?** You need to set up the database first!

### 📋 3-Step Setup:

1. **Open Supabase SQL Editor**: https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/sql

2. **Copy & Paste**: Copy ALL contents from `/supabase/schema.sql` into the SQL Editor

3. **Run**: Click "Run" button and wait for success

✅ **Done!** Refresh your app and the errors will be gone.

📖 **Detailed guide**: See [`/QUICKSTART.md`](/QUICKSTART.md)

---

## 🌟 Features

### For Students/Users:
- 📄 **Create Orders** - Submit printing requests for various services
- 📊 **Track Orders** - Monitor order status in real-time
- 💳 **View Pricing** - Transparent pricing for all services
- 📱 **Responsive Design** - Works on desktop and mobile

### For Administrators:
- 👥 **User Management** - Full CRUD operations for users
- 📋 **Order Management** - View, update, and track all orders
- 💰 **Pricing Control** - Manage service pricing and rates
- 📈 **Analytics Dashboard** - View statistics and completion rates
- 🔒 **Role-Based Access** - Secure admin and user permissions
- 💾 **Database Backup** - Export all data to JSON
- ⚙️ **System Settings** - Configure email notifications and security

---

## 🏗️ Tech Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Demo authentication system
- **Icons**: Lucide React
- **Notifications**: Sonner

---

## 📦 Services Offered

1. **📄 Photocopying** - B&W and Color options (₱1-5/page)
2. **📋 Lamination** - A4 and A3 sizes (₱20-30/sheet)
3. **📚 Bookbinding** - Spiral, Perfect, and Hardcover (₱50-150/book)
4. **🎨 Risograph** - Single and Multi-color printing (₱3-8/page)

---

## 🔑 Demo Accounts

### Admin Account:
- **Email**: `admin@schoolman.com`
- **Password**: `admin123`
- **Access**: Full system control

### User Account:
- **Email**: `user@school.edu`
- **Password**: `user123`
- **Access**: Create and view own orders

---

## 📁 Project Structure

```
├── /components          # React components
│   ├── /ui             # Shadcn UI components
│   ├── AdminDashboard.tsx
│   ├── UserDashboard.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── ...
├── /contexts           # React contexts
│   └── AuthContext.tsx
├── /utils              # Utility functions
│   ├── supabaseClient.ts
│   └── supabaseService.ts
├── /supabase           # Database configuration
│   ├── schema.sql      # Database schema
│   └── README.md
├── /styles
│   └── globals.css     # Global styles
└── App.tsx             # Main app component
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- Supabase account (free tier is fine)
- Modern web browser

### Installation

1. **Clone or download this project**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up the database** (REQUIRED):
   - See [`/QUICKSTART.md`](/QUICKSTART.md) for step-by-step instructions
   - Or see [`/SETUP_DATABASE.md`](/SETUP_DATABASE.md) for detailed guide

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   - Navigate to `http://localhost:5173`
   - Log in with demo credentials

---

## 📚 Documentation

- **[QUICKSTART.md](/QUICKSTART.md)** - Fast setup to fix database errors
- **[SETUP_DATABASE.md](/SETUP_DATABASE.md)** - Detailed database setup guide
- **[SUPABASE_SETUP.md](/SUPABASE_SETUP.md)** - Supabase integration overview
- **[INTEGRATION_CHANGES.md](/INTEGRATION_CHANGES.md)** - Technical implementation details
- **[/supabase/README.md](/supabase/README.md)** - Database schema documentation

---

## 🔧 Configuration

### Supabase Credentials

Already configured in `/utils/supabaseClient.ts`:

```typescript
Project URL: https://cdmrcktlgyncrddqjyab.supabase.co
Anon Key: [Already in code]
Database Password: Pol123###09776
```

### Environment Variables

No `.env` file needed - credentials are embedded for demo purposes.

**For production**: Move credentials to environment variables!

---

## 🎨 Customization

### Update Pricing
1. Log in as admin
2. Go to Settings tab
3. Click "Edit" on any service
4. Update prices and save

### Change Color Scheme
Edit `/styles/globals.css` to modify the gradient color scheme.

### Add Services
1. Update pricing in admin settings
2. Add service options in order form components

---

## 🛡️ Security Notes

⚠️ **This is a demo application** - some security features are simplified:

- **Authentication**: Uses demo accounts (not production-ready)
- **RLS**: Row Level Security is DISABLED for demo purposes
- **API Keys**: Embedded in code (move to env vars for production)

### For Production:
1. Implement Supabase Auth for real authentication
2. Enable Row Level Security (RLS) policies
3. Use environment variables for credentials
4. Add input validation and sanitization
5. Implement rate limiting

---

## 📊 Database Schema

### Main Tables:
- **users** - User accounts (admin/user roles)
- **orders** - Printing service orders
- **pricing** - Service pricing information

### Features:
- Auto-updating timestamps
- Foreign key relationships
- Automatic completion date tracking
- Indexed for performance

See `/supabase/schema.sql` for complete schema.

---

## 🐛 Troubleshooting

### "Could not find table" error
**Fix**: Run `/supabase/schema.sql` in Supabase SQL Editor
**Guide**: See `/QUICKSTART.md`

### Orders not appearing
**Fix**: 
1. Verify database schema is set up
2. Check browser console for errors
3. Ensure you're logged in

### Can't log in
**Fix**: 
1. Use exact credentials: `admin@schoolman.com` / `admin123`
2. Clear browser cache and try again

### Database errors
**Fix**: 
1. Verify Supabase project is active
2. Check API keys in `/utils/supabaseClient.ts`
3. Ensure RLS is disabled in schema

---

## 🤝 Contributing

This is a demo project, but feel free to:
- Fork and modify for your needs
- Report issues or bugs
- Suggest improvements

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 🎯 Roadmap

Potential future enhancements:
- [ ] Real-time order updates with Supabase Realtime
- [ ] File upload for custom print jobs
- [ ] Payment integration
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Multi-location support
- [ ] Advanced analytics and reporting

---

## 📞 Support

For questions or issues:
1. Check the documentation files listed above
2. Review the troubleshooting section
3. Check browser console for error details
4. Verify database setup is complete

---

## ⭐ Features Highlights

### Admin Dashboard:
- 📊 Statistics overview (orders, users, completion rate)
- 📋 Order management with status tracking
- 👥 User CRUD operations
- 💰 Pricing management
- 📧 Email notification settings
- 🔒 Security settings
- 💾 System backup

### User Dashboard:
- ✨ Clean, modern interface
- 📝 Easy order creation
- 📊 Order history tracking
- 🔄 Real-time status updates
- 📱 Mobile-responsive design

---

**Built with ❤️ for educational institutions**

**Last Updated**: November 2025
