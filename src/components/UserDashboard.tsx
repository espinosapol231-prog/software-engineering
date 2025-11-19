import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { LogOut, FileText, Clock, CheckCircle, Upload } from "lucide-react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { ordersAPI } from "../utils/supabaseService";
import type { Order } from "../utils/supabaseService";
import { toast } from "sonner@2.0.3";

export function UserDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("orders");
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);
  
  // New order form state
  const [service, setService] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [paperSize, setPaperSize] = useState("");
  const [color, setColor] = useState("");
  const [bindingType, setBindingType] = useState("");
  const [details, setDetails] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load orders when component mounts
  useEffect(() => {
    if (user?.email) {
      loadOrders();
    }
  }, [user?.email]);

  const loadOrders = async () => {
    if (!user?.email) return;
    
    setIsLoadingOrders(true);
    const result = await ordersAPI.getUserOrders(user.email);
    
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

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user?.email || !service) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    const result = await ordersAPI.createOrder({
      userEmail: user.email,
      service,
      quantity,
      paperSize,
      color,
      bindingType,
      details,
    });

    if (result.success) {
      toast.success("Order created successfully!");
      // Reset form
      setService("");
      setQuantity(1);
      setPaperSize("");
      setColor("");
      setBindingType("");
      setDetails("");
      setSelectedFile(null);
      // Reload orders
      loadOrders();
      // Switch to orders tab
      setActiveTab("orders");
    } else {
      toast.error(result.error || "Failed to create order");
    }

    setIsSubmitting(false);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "default";
      case "in progress":
      case "processing":
        return "secondary";
      default:
        return "outline";
    }
  };

  const stats = {
    total: orders.length,
    inProgress: orders.filter(o => o.status.toLowerCase() === "processing" || o.status.toLowerCase() === "in progress").length,
    completed: orders.filter(o => o.status.toLowerCase() === "completed").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">My Dashboard</h1>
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
            <TabsTrigger value="orders" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">My Orders</TabsTrigger>
            <TabsTrigger value="new-order" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">New Order</TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-2 border-blue-100 hover:shadow-xl hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Total Orders</CardTitle>
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{stats.total}</div>
                  <p className="text-xs text-gray-500 mt-1">All time orders</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-100 hover:shadow-xl hover:border-purple-300 transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">In Progress</CardTitle>
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                    <Clock className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{stats.inProgress}</div>
                  <p className="text-xs text-gray-500 mt-1">Currently processing</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-100 hover:shadow-xl hover:border-green-300 transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Completed</CardTitle>
                  <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">{stats.completed}</div>
                  <p className="text-xs text-gray-500 mt-1">Successfully delivered</p>
                </CardContent>
              </Card>
            </div>

            {/* Orders List */}
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-purple-100">
                <CardTitle className="text-gray-900">Recent Orders</CardTitle>
                <CardDescription>Track your printing orders</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {isLoadingOrders ? (
                  <div className="text-center py-8 text-gray-500">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mb-2"></div>
                    <p>Loading orders...</p>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-lg">No orders yet</p>
                    <p className="text-sm mt-1">Create your first order!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-5 border-2 border-purple-100 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:border-purple-300 transition-all duration-300 hover:shadow-md"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{order.id.substring(0, 12)}...</span>
                            <Badge variant={getStatusBadgeVariant(order.status)} className="shadow-sm">
                              {order.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-700">
                            <span className="font-medium text-purple-600">{order.service}</span> • {order.quantity} {order.quantity === 1 ? 'copy' : 'copies'}
                          </p>
                          {order.paperSize && <p className="text-xs text-gray-500">📄 Size: {order.paperSize}</p>}
                          {order.color && <p className="text-xs text-gray-500">🎨 Color: {order.color}</p>}
                          <p className="text-xs text-gray-500">📅 {new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          {order.details && (
                            <p className="text-xs text-gray-500 mb-2 max-w-xs">{order.details}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="new-order" className="space-y-6">
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-purple-100">
                <CardTitle className="text-gray-900">Create New Order</CardTitle>
                <CardDescription>Upload files and select printing options</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmitOrder} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Type *</Label>
                    <Select value={service} onValueChange={setService} required>
                      <SelectTrigger className="border-purple-200 focus:border-purple-400">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Photocopying">📄 Photocopying</SelectItem>
                        <SelectItem value="Lamination">✨ Lamination</SelectItem>
                        <SelectItem value="Bookbinding">📚 Bookbinding</SelectItem>
                        <SelectItem value="Risograph">🖨️ Risograph</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="file">Upload File</Label>
                    <div className="border-2 border-dashed border-purple-200 rounded-lg p-8 text-center hover:border-purple-400 hover:bg-purple-50/50 transition-all cursor-pointer">
                      <Upload className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF, DOC, DOCX up to 50MB
                      </p>
                      <Input
                        id="file"
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            setSelectedFile(e.target.files[0].name);
                          }
                        }}
                      />
                    </div>
                    {selectedFile && (
                      <p className="text-sm text-green-600 bg-green-50 px-3 py-2 rounded-md">✓ Selected: {selectedFile}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="copies">Number of Copies *</Label>
                      <Input 
                        id="copies" 
                        type="number" 
                        min="1" 
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                        className="border-purple-200 focus:border-purple-400"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="paperSize">Paper Size</Label>
                      <Select value={paperSize} onValueChange={setPaperSize}>
                        <SelectTrigger className="border-purple-200 focus:border-purple-400">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A4">A4</SelectItem>
                          <SelectItem value="A3">A3</SelectItem>
                          <SelectItem value="Letter">Letter</SelectItem>
                          <SelectItem value="Legal">Legal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="color">Color Option</Label>
                      <Select value={color} onValueChange={setColor}>
                        <SelectTrigger className="border-purple-200 focus:border-purple-400">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Black & White">Black & White</SelectItem>
                          <SelectItem value="Color">Color</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bindingType">Binding Type</Label>
                      <Select value={bindingType} onValueChange={setBindingType}>
                        <SelectTrigger className="border-purple-200 focus:border-purple-400">
                          <SelectValue placeholder="Select binding" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Spiral">Spiral</SelectItem>
                          <SelectItem value="Hardcover">Hardcover</SelectItem>
                          <SelectItem value="Perfect">Perfect</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Special Instructions</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any special requirements or notes..."
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="border-purple-200 focus:border-purple-400"
                    />
                  </div>

                  <div className="flex justify-end items-center pt-4 border-t border-purple-100">
                    <Button 
                      type="submit"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Creating Order..." : "Place Order"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-purple-100">
                <CardTitle className="text-gray-900">Profile Information</CardTitle>
                <CardDescription>Manage your account details</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="profile-name">Full Name</Label>
                    <Input id="profile-name" defaultValue={user?.name} className="border-purple-200 focus:border-purple-400" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-email">Email</Label>
                    <Input id="profile-email" type="email" defaultValue={user?.email} disabled className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" className="border-purple-200 focus:border-purple-400" />
                  </div>
                  <Button type="submit" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">Save Changes</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-purple-100">
                <CardTitle className="text-gray-900">Change Password</CardTitle>
                <CardDescription>Update your password</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input id="current-password" type="password" className="border-purple-200 focus:border-purple-400" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" className="border-purple-200 focus:border-purple-400" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-new-password">Confirm New Password</Label>
                    <Input id="confirm-new-password" type="password" className="border-purple-200 focus:border-purple-400" />
                  </div>
                  <Button type="submit" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">Update Password</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}