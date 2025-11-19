import { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Features } from "./components/Features";
import { Pricing } from "./components/Pricing";
import { Locations } from "./components/Locations";
import { Footer } from "./components/Footer";
import { LoginDialog } from "./components/LoginDialog";
import { RegisterDialog } from "./components/RegisterDialog";
import { AdminDashboard } from "./components/AdminDashboard";
import { UserDashboard } from "./components/UserDashboard";
import { Toaster } from "./components/ui/sonner";

function AppContent() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const { user, isAuthenticated } = useAuth();

  // If user is authenticated, show appropriate dashboard
  if (isAuthenticated && user) {
    if (user.role === "admin") {
      return <AdminDashboard />;
    } else {
      return <UserDashboard />;
    }
  }

  // Otherwise show the landing page
  return (
    <div className="min-h-screen bg-white">
      <Header 
        onLoginClick={() => setShowLogin(true)}
        onRegisterClick={() => setShowRegister(true)}
      />
      <Hero onGetStarted={() => setShowRegister(true)} />
      <Services />
      <Features />
      <Pricing />
      <Locations />
      <Footer />
      
      <LoginDialog 
        open={showLogin} 
        onOpenChange={setShowLogin}
        onSwitchToRegister={() => {
          setShowLogin(false);
          setShowRegister(true);
        }}
      />
      <RegisterDialog 
        open={showRegister} 
        onOpenChange={setShowRegister}
        onSwitchToLogin={() => {
          setShowRegister(false);
          setShowLogin(true);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster />
    </AuthProvider>
  );
}