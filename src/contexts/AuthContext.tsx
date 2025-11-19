import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { supabase } from "../utils/supabaseClient";
import { usersAPI } from "../utils/supabaseService";

export type UserRole = "admin" | "user" | null;

interface User {
  email: string;
  name: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo accounts for local authentication
const DEMO_ACCOUNTS = {
  "admin@schoolman.com": {
    email: "admin@schoolman.com",
    password: "admin123",
    name: "Admin User",
    role: "admin" as const,
  },
  "user@school.edu": {
    email: "user@school.edu",
    password: "user123",
    name: "Demo User",
    role: "user" as const,
  },
};

// Simple hash function for password storage (demo purposes)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Initialize localStorage with demo accounts and load saved user
  useEffect(() => {
    // Initialize demo accounts in localStorage if not exists
    const storedAccounts = localStorage.getItem("schoolman_accounts");
    if (!storedAccounts) {
      const accounts: Record<string, any> = {};
      Object.entries(DEMO_ACCOUNTS).forEach(([email, account]) => {
        accounts[email] = {
          email: account.email,
          password: simpleHash(account.password),
          name: account.name,
          role: account.role,
        };
      });
      localStorage.setItem("schoolman_accounts", JSON.stringify(accounts));
    }

    // Load current user from localStorage
    const savedUser = localStorage.getItem("schoolman_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Error parsing saved user:", error);
        localStorage.removeItem("schoolman_user");
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Normalize email to lowercase
      const normalizedEmail = email.toLowerCase().trim();
      
      // Get accounts from localStorage (for demo accounts)
      const storedAccounts = localStorage.getItem("schoolman_accounts");
      if (storedAccounts) {
        const accounts = JSON.parse(storedAccounts);
        const account = accounts[normalizedEmail];

        if (account) {
          // Verify password
          const hashedPassword = simpleHash(password);
          if (account.password === hashedPassword) {
            // Login successful with demo account
            const userData = {
              email: account.email,
              name: account.name,
              role: account.role,
            };

            setUser(userData);
            localStorage.setItem("schoolman_user", JSON.stringify(userData));
            
            // Try to sync user to Supabase (optional, won't fail login if it doesn't work)
            try {
              const userCheck = await usersAPI.getUserByEmail(normalizedEmail);
              if (!userCheck.success || !userCheck.user) {
                // Create user in Supabase if doesn't exist
                await usersAPI.createUser({
                  email: account.email,
                  name: account.name,
                  role: account.role,
                  phone: account.phone,
                });
              }
            } catch (error) {
              // Silently fail - user is still logged in locally
              console.log("Supabase sync skipped (database not set up yet):", error);
            }
            
            return true;
          }
        }
      }

      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const register = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return { success: false, error: "Please enter a valid email address" };
      }

      // Validate name
      if (!name || name.trim().length < 2) {
        return { success: false, error: "Name must be at least 2 characters long" };
      }

      // Validate password
      if (password.length < 6) {
        return { success: false, error: "Password must be at least 6 characters long" };
      }

      // Normalize email to lowercase
      const normalizedEmail = email.toLowerCase().trim();

      // Check if user exists in localStorage
      const storedAccounts = localStorage.getItem("schoolman_accounts");
      const accounts = storedAccounts ? JSON.parse(storedAccounts) : {};
      
      if (accounts[normalizedEmail]) {
        return { success: false, error: "An account with this email already exists" };
      }

      // Create account in localStorage FIRST (works without database)
      accounts[normalizedEmail] = {
        email: normalizedEmail,
        password: simpleHash(password),
        name: name.trim(),
        role: "user",
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem("schoolman_accounts", JSON.stringify(accounts));

      // Try to sync to Supabase (optional, won't fail registration if it doesn't work)
      try {
        // Check if user exists in Supabase
        const existingUser = await usersAPI.getUserByEmail(normalizedEmail);
        
        if (!existingUser.success || !existingUser.user) {
          // Try to create user in Supabase
          await usersAPI.createUser({
            email: normalizedEmail,
            name: name.trim(),
            role: "user",
          });
        }
      } catch (error) {
        // Silently fail - user is still registered locally
        console.log("Supabase sync skipped (database not set up yet):", error);
      }

      return { success: true };
    } catch (error: any) {
      console.error("Registration error:", error);
      return { success: false, error: "Registration failed. Please try again." };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("schoolman_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}