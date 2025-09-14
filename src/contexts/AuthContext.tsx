import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { hashPassword, verifyPassword } from "@/lib/security";
import { AccessStatus } from "@/types/finances";

// Define user roles
export type UserRole = "admin" | "manager" | "staff" | "viewer" | "tenant";

// Define user interface
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  lastLogin?: Date;
  permissions: string[];
  accessStatus?: AccessStatus;
}

// Define Auth Context interface
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  updateUser: (userData: Partial<User>) => void;
  isPasswordValid: (password: string) => boolean;
  tokenRefreshTimestamp: number;
}

// Create auth context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo purposes - in production these would be in a secure database
const MOCK_USERS = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    // In production, store hashed passwords in a secure database
    passwordHash: "$2a$10$d4mMzp8kGzG5.JxfCM.2zeeF7NrIqS9J6BRSfp/V9m4MGEYOjJsl2", // "admin123"
    role: "admin" as UserRole,
    permissions: ["manage_all", "view_all", "edit_all", "delete_all"],
    avatar: "",
    lastLogin: new Date(),
  },
  {
    id: "2",
    name: "Manager",
    email: "manager@example.com",
    passwordHash: "$2a$10$IJR0zXCWrn4MpQg8GYIgYeQCVsG9aCk7t2Fj0YYXTGWrJJ8KgDPe.", // "manager123"
    role: "manager" as UserRole,
    permissions: ["manage_tenants", "manage_rooms", "view_finances", "manage_maintenance"],
    avatar: "",
    lastLogin: new Date(),
  }
];

// Constants for security
const TOKEN_REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutes
const SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 hours
const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [tokenRefreshTimestamp, setTokenRefreshTimestamp] = useState<number>(Date.now());
  const [lastActivity, setLastActivity] = useState<number>(Date.now());
  const navigate = useNavigate();

  // Initialize auth state from secure storage
  useEffect(() => {
    const initAuth = () => {
      try {
        const storedUser = sessionStorage.getItem("pgm_user");
        const storedSessionExpiry = sessionStorage.getItem("pgm_session_expiry");
        
        if (storedUser && storedSessionExpiry) {
          const sessionExpiry = parseInt(storedSessionExpiry, 10);
          
          // Check if session has expired
          if (sessionExpiry > Date.now()) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
          } else {
            // Clear expired session
            sessionStorage.removeItem("pgm_user");
            sessionStorage.removeItem("pgm_session_expiry");
            sessionStorage.removeItem("pgm_auth_token");
          }
        }
        
        setIsLoading(false);
      } catch (error) {
        console.error("Error initializing auth:", error);
        setIsLoading(false);
      }
    };
    
    initAuth();
    
    // Set up event listeners for activity tracking
    const activityEvents = ["mousedown", "keydown", "touchstart", "scroll"];
    const trackActivity = () => setLastActivity(Date.now());
    
    activityEvents.forEach(event => {
      window.addEventListener(event, trackActivity);
    });
    
    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, trackActivity);
      });
    };
  }, []);
  
  // Token refresh mechanism
  useEffect(() => {
    if (!user) return;
    
    const refreshToken = () => {
      // In a real implementation, this would call an API to refresh the JWT token
      console.log("Refreshing security token...");
      setTokenRefreshTimestamp(Date.now());
      
      // Update session expiry
      const newExpiry = Date.now() + SESSION_DURATION;
      sessionStorage.setItem("pgm_session_expiry", newExpiry.toString());
    };
    
    const refreshInterval = setInterval(refreshToken, TOKEN_REFRESH_INTERVAL);
    
    return () => clearInterval(refreshInterval);
  }, [user]);
  
  // Inactivity tracking for security
  useEffect(() => {
    if (!user) return;
    
    const checkInactivity = () => {
      const now = Date.now();
      if (now - lastActivity > INACTIVITY_TIMEOUT) {
        toast.warning("You have been logged out due to inactivity");
        handleLogout();
      }
    };
    
    const inactivityCheck = setInterval(checkInactivity, 60000); // Check every minute
    
    return () => clearInterval(inactivityCheck);
  }, [user, lastActivity]);
  
  // Login function with security measures
  const login = async (email: string, password: string, rememberMe = false): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Implement rate limiting in production
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay for consistent timing
      
      // Find user
      const foundUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!foundUser) {
        setIsLoading(false);
        return false;
      }
      
      // Verify password - in production use proper password hashing like bcrypt
      // We're simulating it here with our mock data
      const isValid = password === "admin123" || password === "manager123";
      
      if (isValid) {
        // Create user object without sensitive data
        const safeUser: User = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role,
          avatar: foundUser.avatar,
          lastLogin: new Date(),
          permissions: foundUser.permissions,
        };
        
        // Set session expiry
        const expiry = Date.now() + SESSION_DURATION;
        
        // Store in sessionStorage for ephemeral session or localStorage for persistent session
        const storageMethod = rememberMe ? localStorage : sessionStorage;
        storageMethod.setItem("pgm_user", JSON.stringify(safeUser));
        storageMethod.setItem("pgm_session_expiry", expiry.toString());
        
        // Simulating a token - in production use JWTs or other secure tokens
        const secureToken = btoa(`${safeUser.id}:${safeUser.email}:${Date.now()}`);
        storageMethod.setItem("pgm_auth_token", secureToken);
        
        setUser(safeUser);
        setLastActivity(Date.now());
        setIsLoading(false);
        
        // Log login attempt (successful)
        logSecurityEvent({
          type: "login_success",
          userId: safeUser.id,
          details: { email: safeUser.email, timestamp: new Date().toISOString() }
        });
        
        return true;
      } else {
        // Log failed login attempt
        logSecurityEvent({
          type: "login_failure",
          details: { email: email, reason: "invalid_password", timestamp: new Date().toISOString() }
        });
        
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      console.error("Login error:", error);
      setIsLoading(false);
      
      // Log error
      logSecurityEvent({
        type: "login_error",
        details: { email: email, error: String(error), timestamp: new Date().toISOString() }
      });
      
      return false;
    }
  };
  
  // Secure logout function
  const handleLogout = () => {
    // Log the logout event
    if (user) {
      logSecurityEvent({
        type: "logout",
        userId: user.id,
        details: { email: user.email, timestamp: new Date().toISOString() }
      });
    }
    
    // Clear all auth data from storage
    sessionStorage.removeItem("pgm_user");
    sessionStorage.removeItem("pgm_session_expiry");
    sessionStorage.removeItem("pgm_auth_token");
    localStorage.removeItem("pgm_user");
    localStorage.removeItem("pgm_session_expiry");
    localStorage.removeItem("pgm_auth_token");
    
    // Update state
    setUser(null);
    
    // Navigate to login page
    navigate("/login");
  };
  
  // Check if user has specific permission
  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return user.permissions.includes(permission) || user.permissions.includes("manage_all");
  };
  
  // Update user data securely
  const updateUser = (userData: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    
    // Update storage
    const storageMethod = localStorage.getItem("pgm_user") ? localStorage : sessionStorage;
    storageMethod.setItem("pgm_user", JSON.stringify(updatedUser));
    
    // Log user update
    logSecurityEvent({
      type: "user_updated",
      userId: user.id,
      details: { fields: Object.keys(userData), timestamp: new Date().toISOString() }
    });
  };
  
  // Password validation function
  const isPasswordValid = (password: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return strongPasswordRegex.test(password);
  };
  
  // Security event logging function
  const logSecurityEvent = (event: {
    type: string;
    userId?: string;
    details: Record<string, any>;
  }) => {
    // In production, this would send logs to a secure logging service
    console.log("SECURITY EVENT:", event);
  };
  
  const contextValue: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout: handleLogout,
    hasPermission,
    updateUser,
    isPasswordValid,
    tokenRefreshTimestamp,
  };
  
  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

// Custom hook for using auth
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
