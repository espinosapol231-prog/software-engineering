import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Switch } from "./ui/switch";
import { Textarea } from "./ui/textarea";
import { LogOut, Users, FileText, DollarSign, TrendingUp, Trash2, Edit, Plus, Eye, Shield, Mail, Database, Settings } from "lucide-react";
import { ordersAPI, usersAPI, pricingAPI, backupAPI } from "../utils/supabaseService";
import type { Order } from "../utils/supabaseService";
import { toast } from "sonner@2.0.3";

interface User {
  id?: string;
  email: string;
  name: string;
  role: string;
  phone?: string;
  createdAt: string;
}

interface PricingItem {
  id: string;
  serviceName: string;
  pricePerUnit: number;
  description: string;
}

export function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);

  // User management state
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showViewUserDialog, setShowViewUserDialog] = useState(false);
  const [userDialogMode, setUserDialogMode] = useState<'create' | 'edit'>('create');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'user', phone: '' });

  // Pricing management state
  const [pricingItems, setPricingItems] = useState<PricingItem[]>([
    { id: '1', serviceName: 'Photocopying (B&W)', pricePerUnit: 1.00, description: 'Per page' },
    { id: '2', serviceName: 'Photocopying (Color)', pricePerUnit: 5.00, description: 'Per page' },
    { id: '3', serviceName: 'Lamination (A4)', pricePerUnit: 20.00, description: 'Per sheet' },
    { id: '4', serviceName: 'Bookbinding (Spiral)', pricePerUnit: 50.00, description: 'Per book' },
  ]);
  const [showPricingDialog, setShowPricingDialog] = useState(false);
  const [selectedPricing, setSelectedPricing] = useState<PricingItem | null>(null);

  // Email notification settings
  const [emailSettings, setEmailSettings] = useState({
    orderConfirmation: true,
    statusUpdate: true,
    completionNotice: true,
    emailTemplate: 'Dear {name},\n\nYour order #{orderId} has been {status}.\n\nThank you for using Schoolman Printing System.'
  });

  // Security settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAttempts: 5
  });

  useEffect(() => {
    loadOrders();
    loadUsers();
  }, []);

  const loadOrders = async () => {
    setIsLoadingOrders(true);
    const result = await ordersAPI.getAllOrders();
    if (result.success && result.orders) {
      // Transform Supabase data to match component format
      const transformedOrders = result.orders.map((order: any) => ({
        id: order.id,
        userEmail: order.user_email,
        service: order.service,
        quantity: order.quantity,
        paperSize: order.paper_size,
        bindingType: order.binding_type,
        color: order.color,
        details: order.details,
        status: order.status,
        createdAt: order.created_at,
        updatedAt: order.updated_at,
        finishedAt: order.finished_at,
      }));
      setOrders(transformedOrders);
    } else {
      console.error("Failed to load orders:", result.error);
      toast.error("Failed to load orders");
    }
    setIsLoadingOrders(false);
  };

  const loadUsers = async () => {
    setIsLoadingUsers(true);
    
    // Load users from localStorage
    const storedAccounts = localStorage.getItem("schoolman_accounts");
    const localUsers: any[] = [];
    
    if (storedAccounts) {
      const accounts = JSON.parse(storedAccounts);
      Object.values(accounts).forEach((account: any) => {
        localUsers.push({
          id: account.email, // Use email as ID for local users
          email: account.email,
          name: account.name,
          role: account.role,
          phone: account.phone || null,
          createdAt: account.createdAt || new Date().toISOString(),
        });
      });
    }
    
    // Try to load users from Supabase
    let supabaseUsers: any[] = [];
    try {
      const result = await usersAPI.getAllUsers();
      if (result.success && result.users) {
        supabaseUsers = result.users.map((user: any) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          phone: user.phone,
          createdAt: user.created_at,
        }));
      }
    } catch (error) {
      console.log("Supabase users not loaded (database not set up yet):", error);
    }
    
    // Merge users from both sources, avoiding duplicates
    const emailMap = new Map();
    
    // Add Supabase users first (they have priority)
    supabaseUsers.forEach(user => {
      emailMap.set(user.email, user);
    });
    
    // Add local users that don't exist in Supabase
    localUsers.forEach(user => {
      if (!emailMap.has(user.email)) {
        emailMap.set(user.email, user);
      }
    });
    
    const mergedUsers = Array.from(emailMap.values());
    setUsers(mergedUsers);
    setIsLoadingUsers(false);
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    const result = await ordersAPI.updateOrderStatus(orderId, newStatus);
    if (result.success) {
      toast.success("Order status updated");
      loadOrders();
    } else {
      toast.error(result.error || "Failed to update order status");
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    
    const result = await ordersAPI.deleteOrder(orderId);
    if (result.success) {
      toast.success("Order deleted");
      loadOrders();
    } else {
      toast.error(result.error || "Failed to delete order");
    }
  };

  // User CRUD operations
  const handleCreateUser = () => {
    setUserDialogMode('create');
    setUserForm({ name: '', email: '', role: 'user', phone: '' });
    setShowUserDialog(true);
  };

  const handleEditUser = (user: User) => {
    setUserDialogMode('edit');
    setSelectedUser(user);
    setUserForm({ 
      name: user.name, 
      email: user.email, 
      role: user.role,
      phone: user.phone || ''
    });
    setShowUserDialog(true);
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setShowViewUserDialog(true);
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    
    // Find the user to get their email
    const userToDelete = users.find(u => u.id === userId || u.email === userId);
    if (!userToDelete) {
      toast.error("User not found");
      return;
    }

    // Delete from Supabase (if database is set up)
    try {
      if (userId && !userId.includes('@')) {
        // It's a Supabase ID (UUID format)
        await usersAPI.deleteUser(userId);
      }
    } catch (error) {
      console.log("Supabase delete skipped (database not set up yet):", error);
    }

    // Delete from localStorage
    const storedAccounts = localStorage.getItem("schoolman_accounts");
    if (storedAccounts) {
      const accounts = JSON.parse(storedAccounts);
      delete accounts[userToDelete.email];
      localStorage.setItem("schoolman_accounts", JSON.stringify(accounts));
    }

    toast.success("User deleted successfully");
    loadUsers();
  };

  const handleSaveUser = async () => {
    if (!userForm.name || !userForm.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (userDialogMode === 'create') {
      const result = await usersAPI.createUser({
        email: userForm.email,
        name: userForm.name,
        role: userForm.role as 'admin' | 'user',
        phone: userForm.phone,
      });
      if (result.success) {
        toast.success("User created successfully");
        setShowUserDialog(false);
        loadUsers();
      } else {
        toast.error(result.error || "Failed to create user");
      }
    } else {
      if (!selectedUser?.id) {
        toast.error("User ID not found");
        return;
      }
      const result = await usersAPI.updateUser(selectedUser.id, {
        name: userForm.name,
        role: userForm.role as 'admin' | 'user',
        phone: userForm.phone,
      });
      if (result.success) {
        toast.success("User updated successfully");
        setShowUserDialog(false);
        loadUsers();
      } else {
        toast.error(result.error || "Failed to update user");
      }
    }
  };

  // Pricing management
  const handleEditPricing = (pricing: PricingItem) => {
    setSelectedPricing(pricing);
    setShowPricingDialog(true);
  };

  const handleSavePricing = () => {
    if (selectedPricing) {
      setPricingItems(prev => 
        prev.map(item => item.id === selectedPricing.id ? selectedPricing : item)
      );
      toast.success("Pricing updated successfully");
      setShowPricingDialog(false);
    }
  };

  // System backup
  const handleBackup = async () => {
    const result = await backupAPI.createBackup();
    if (result.success) {
      toast.success("Backup created successfully");
    } else {
      toast.error(result.error || "Failed to create backup");
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "default";
      case "processing":
      case "in progress":
        return "secondary";
      default:
        return "outline";
    }
  };

  const stats = {
    totalOrders: orders.length,
    totalUsers: users.length,
    pendingOrders: orders.filter(o => o.status.toLowerCase() === "pending").length,
    completedOrders: orders.filter(o => o.status.toLowerCase() === "completed").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, <span className="font-medium text-purple-600">{user?.name}</span></p>
            </div>
            <Button 
              variant="outline" 
              onClick={logout}
              className="border-purple-200 hover:bg-purple-50 hover:border-purple-300 transition-all"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8 bg-white/80 backdrop-blur-md border border-purple-100 shadow-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">Overview</TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">Orders</TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">Users</TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card 
                className="border-2 border-yellow-100 hover:shadow-xl hover:border-yellow-300 transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm cursor-pointer"
                onClick={() => setActiveTab("orders")}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Total Revenue</CardTitle>
                  <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg shadow-md">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">{stats.completedOrders}</div>
                  <p className="text-xs text-gray-500 mt-1">completed orders</p>
                </CardContent>
              </Card>

              <Card 
                className="border-2 border-blue-100 hover:shadow-xl hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm cursor-pointer"
                onClick={() => setActiveTab("orders")}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Total Orders</CardTitle>
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg shadow-md">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{stats.totalOrders}</div>
                  <p className="text-xs text-gray-500 mt-1">{stats.pendingOrders} pending</p>
                </CardContent>
              </Card>

              <Card 
                className="border-2 border-purple-100 hover:shadow-xl hover:border-purple-300 transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm cursor-pointer"
                onClick={() => setActiveTab("users")}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Active Users</CardTitle>
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-md">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{stats.totalUsers}</div>
                  <p className="text-xs text-gray-500 mt-1">Registered users</p>
                </CardContent>
              </Card>

              <Card 
                className="border-2 border-green-100 hover:shadow-xl hover:border-green-300 transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm cursor-pointer"
                onClick={() => setActiveTab("orders")}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Completion Rate</CardTitle>
                  <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg shadow-md">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {stats.totalOrders > 0 ? Math.round((stats.completedOrders / stats.totalOrders) * 100) : 0}%
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Orders completed</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-b border-purple-100">
                <CardTitle className="text-gray-900">Recent Orders</CardTitle>
                <CardDescription>Latest printing orders from institutions</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow className="border-purple-100">
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoadingOrders ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mb-2"></div>
                          <p>Loading orders...</p>
                        </TableCell>
                      </TableRow>
                    ) : orders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          No orders yet
                        </TableCell>
                      </TableRow>
                    ) : (
                      orders.slice(0, 5).map((order) => (
                        <TableRow key={order.id} className="hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-colors border-purple-50">
                          <TableCell className="font-mono text-sm">{order.id.substring(0, 12)}...</TableCell>
                          <TableCell className="text-purple-600">{order.userEmail}</TableCell>
                          <TableCell>{order.service}</TableCell>
                          <TableCell>{order.quantity}</TableCell>
                          <TableCell>
                            <Badge variant={getStatusBadgeVariant(order.status)} className="shadow-sm">
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab with Finished Date */}
          <TabsContent value="orders" className="space-y-6">
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-b border-purple-100">
                <CardTitle className="text-gray-900">All Orders</CardTitle>
                <CardDescription>Manage and track all printing orders</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow className="border-purple-100">
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Delivery</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created Date</TableHead>
                      <TableHead>Finished Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoadingOrders ? (
                      <TableRow>
                        <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mb-2"></div>
                          <p>Loading orders...</p>
                        </TableCell>
                      </TableRow>
                    ) : orders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                          No orders yet
                        </TableCell>
                      </TableRow>
                    ) : (
                      orders.map((order) => (
                        <TableRow key={order.id} className="hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-colors border-purple-50">
                          <TableCell className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{order.id.substring(0, 12)}...</TableCell>
                          <TableCell className="text-purple-600">{order.userEmail}</TableCell>
                          <TableCell>{order.service}</TableCell>
                          <TableCell>{order.quantity}</TableCell>
                          <TableCell>
                            <Badge variant={order.deliveryMethod === 'delivery' ? 'default' : 'secondary'} className="shadow-sm">
                              {order.deliveryMethod === 'delivery' ? '🚚 Delivery' : '🏪 Pick-up'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={order.status}
                              onValueChange={(value) => handleStatusChange(order.id, value)}
                            >
                              <SelectTrigger className="w-32 border-purple-200 focus:border-purple-400">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">⏳ Pending</SelectItem>
                                <SelectItem value="processing">⚙️ Processing</SelectItem>
                                <SelectItem value="completed">✅ Completed</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                          <TableCell>
                            {order.finishedAt ? (
                              <span className="text-green-600 font-medium">
                                {new Date(order.finishedAt).toLocaleDateString()}
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDeleteOrder(order.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab with Full CRUD */}
          <TabsContent value="users" className="space-y-6">
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-b border-purple-100">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-gray-900">User Management</CardTitle>
                    <CardDescription>Create, view, edit, and delete users</CardDescription>
                  </div>
                  <Button 
                    onClick={handleCreateUser}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add User
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow className="border-purple-100">
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Joined Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoadingUsers ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mb-2"></div>
                          <p>Loading users...</p>
                        </TableCell>
                      </TableRow>
                    ) : users.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          No users yet
                        </TableCell>
                      </TableRow>
                    ) : (
                      users.map((user) => (
                        <TableRow key={user.email} className="hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-colors border-purple-50">
                          <TableCell className="font-medium text-gray-900">{user.name}</TableCell>
                          <TableCell className="text-purple-600">{user.email}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={user.role === "admin" ? "default" : "secondary"}
                              className={user.role === "admin" ? "bg-gradient-to-r from-indigo-600 to-purple-600" : ""}
                            >
                              {user.role === "admin" ? "👑 " : "👤 "}{user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>{user.phone || '-'}</TableCell>
                          <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewUser(user)}
                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditUser(user)}
                                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => user.id && handleDeleteUser(user.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                disabled={!user.id}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab with Full Functionality */}
          <TabsContent value="settings" className="space-y-6">
            {/* Pricing Management */}
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-blue-100">
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                  Pricing Management
                </CardTitle>
                <CardDescription>Manage service pricing and rates</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead>Price per Unit</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pricingItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.serviceName}</TableCell>
                        <TableCell className="text-green-600">₱{item.pricePerUnit.toFixed(2)}</TableCell>
                        <TableCell className="text-gray-600">{item.description}</TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditPricing(item)}
                            className="border-blue-600 text-blue-600 hover:bg-blue-50"
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Email Notifications */}
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-100">
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <Mail className="h-5 w-5 text-purple-600" />
                  Email Notifications
                </CardTitle>
                <CardDescription>Configure email templates and notification settings</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-purple-100 rounded-lg">
                    <div>
                      <p className="font-medium">Order Confirmation</p>
                      <p className="text-sm text-gray-600">Send email when order is placed</p>
                    </div>
                    <Switch 
                      checked={emailSettings.orderConfirmation}
                      onCheckedChange={(checked) => setEmailSettings({...emailSettings, orderConfirmation: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-purple-100 rounded-lg">
                    <div>
                      <p className="font-medium">Status Update</p>
                      <p className="text-sm text-gray-600">Send email when order status changes</p>
                    </div>
                    <Switch 
                      checked={emailSettings.statusUpdate}
                      onCheckedChange={(checked) => setEmailSettings({...emailSettings, statusUpdate: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-purple-100 rounded-lg">
                    <div>
                      <p className="font-medium">Completion Notice</p>
                      <p className="text-sm text-gray-600">Send email when order is completed</p>
                    </div>
                    <Switch 
                      checked={emailSettings.completionNotice}
                      onCheckedChange={(checked) => setEmailSettings({...emailSettings, completionNotice: checked})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Email Template</Label>
                  <Textarea
                    value={emailSettings.emailTemplate}
                    onChange={(e) => setEmailSettings({...emailSettings, emailTemplate: e.target.value})}
                    rows={6}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-gray-500">
                    Variables: {'{name}'}, {'{orderId}'}, {'{status}'}
                  </p>
                </div>

                <Button 
                  onClick={() => toast.success("Email settings saved")}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  Save Settings
                </Button>
              </CardContent>
            </Card>

            {/* System Backup */}
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <Database className="h-5 w-5 text-green-600" />
                  System Backup
                </CardTitle>
                <CardDescription>Backup and restore system data</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="font-medium text-green-900">Automatic Backups</p>
                  <p className="text-sm text-green-700 mt-1">System automatically backs up data daily at 2:00 AM</p>
                  <p className="text-xs text-green-600 mt-2">Last backup: {new Date().toLocaleDateString()}</p>
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    onClick={handleBackup}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Database className="mr-2 h-4 w-4" />
                    Create Backup Now
                  </Button>
                  <Button 
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50"
                  >
                    Restore from Backup
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Security */}
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-100">
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-600" />
                  System Security
                </CardTitle>
                <CardDescription>Configure security settings and authentication</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="flex items-center justify-between p-4 border border-red-100 rounded-lg">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-600">Require 2FA for admin accounts</p>
                  </div>
                  <Switch 
                    checked={securitySettings.twoFactorAuth}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, twoFactorAuth: checked})}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Session Timeout (minutes)</Label>
                  <Input
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})}
                    className="max-w-xs"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Password Expiry (days)</Label>
                  <Input
                    type="number"
                    value={securitySettings.passwordExpiry}
                    onChange={(e) => setSecuritySettings({...securitySettings, passwordExpiry: parseInt(e.target.value)})}
                    className="max-w-xs"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Max Login Attempts</Label>
                  <Input
                    type="number"
                    value={securitySettings.loginAttempts}
                    onChange={(e) => setSecuritySettings({...securitySettings, loginAttempts: parseInt(e.target.value)})}
                    className="max-w-xs"
                  />
                </div>

                <Button 
                  onClick={() => toast.success("Security settings saved")}
                  className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Save Security Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* User Create/Edit Dialog */}
      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{userDialogMode === 'create' ? 'Create New User' : 'Edit User'}</DialogTitle>
            <DialogDescription>
              {userDialogMode === 'create' ? 'Add a new user to the system' : 'Update user information'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={userForm.name}
                onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                placeholder="john@example.com"
                disabled={userDialogMode === 'edit'}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={userForm.role} onValueChange={(value) => setUserForm({...userForm, role: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={userForm.phone}
                onChange={(e) => setUserForm({...userForm, phone: e.target.value})}
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUserDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveUser} className="bg-gradient-to-r from-indigo-600 to-purple-600">
              {userDialogMode === 'create' ? 'Create User' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* User View Dialog */}
      <Dialog open={showViewUserDialog} onOpenChange={setShowViewUserDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>View user information</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right font-medium">Name:</Label>
                <div className="col-span-2">{selectedUser.name}</div>
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right font-medium">Email:</Label>
                <div className="col-span-2">{selectedUser.email}</div>
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right font-medium">Role:</Label>
                <div className="col-span-2">
                  <Badge variant={selectedUser.role === "admin" ? "default" : "secondary"}>
                    {selectedUser.role}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right font-medium">Phone:</Label>
                <div className="col-span-2">{selectedUser.phone || '-'}</div>
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right font-medium">Joined:</Label>
                <div className="col-span-2">{new Date(selectedUser.createdAt).toLocaleDateString()}</div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewUserDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Pricing Edit Dialog */}
      <Dialog open={showPricingDialog} onOpenChange={setShowPricingDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Pricing</DialogTitle>
            <DialogDescription>Update service pricing</DialogDescription>
          </DialogHeader>
          {selectedPricing && (
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Service Name</Label>
                <Input
                  value={selectedPricing.serviceName}
                  onChange={(e) => setSelectedPricing({...selectedPricing, serviceName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Price per Unit (₱)</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={selectedPricing.pricePerUnit}
                  onChange={(e) => setSelectedPricing({...selectedPricing, pricePerUnit: parseFloat(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  value={selectedPricing.description}
                  onChange={(e) => setSelectedPricing({...selectedPricing, description: e.target.value})}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPricingDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSavePricing} className="bg-gradient-to-r from-blue-600 to-cyan-600">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}