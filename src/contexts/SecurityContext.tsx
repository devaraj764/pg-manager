
import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { toast } from "sonner";
import { trackEvent } from "@/lib/monitoring";
import { logSecurityEvent } from "@/lib/security";

interface SecurityContextType {
  securityLevel: "standard" | "high" | "maximum";
  lastActivity: number;
  updateLastActivity: () => void;
  isSessionExpired: boolean;
  setIsSessionExpired: React.Dispatch<React.SetStateAction<boolean>>;
  sessionTimeout: number;
  extendSession: () => void;
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const SecurityProvider = ({ children }: { children: React.ReactNode }) => {
  const [securityLevel, setSecurityLevel] = useState<"standard" | "high" | "maximum">("standard");
  const [lastActivity, setLastActivity] = useState<number>(Date.now());
  const [isSessionExpired, setIsSessionExpired] = useState<boolean>(false);
  const [sessionTimeout, setSessionTimeout] = useState<number>(15); // Default 15 minutes
  const { user, isAuthenticated, tokenRefreshTimestamp } = useAuth();
  
  // Function to update last activity timestamp
  const updateLastActivity = () => {
    setLastActivity(Date.now());
    
    // Track activity for analytics
    if (user) {
      trackEvent('user_activity', {
        userId: user.id,
        timestamp: new Date().toISOString(),
        userRole: user.role
      });
    }
  };
  
  // Function to extend session
  const extendSession = () => {
    setIsSessionExpired(false);
    updateLastActivity();
    toast.success("Session extended successfully");
  };
  
  // Monitor token refresh
  useEffect(() => {
    if (tokenRefreshTimestamp) {
      console.log("Security context: Token refreshed at", new Date(tokenRefreshTimestamp));
      
      // Log security event for token refresh
      if (user) {
        logSecurityEvent({
          type: "token_refreshed",
          userId: user.id,
          details: {
            timestamp: new Date(tokenRefreshTimestamp).toISOString()
          }
        });
      }
    }
  }, [tokenRefreshTimestamp, user]);
  
  // Set security level based on user role
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        setSecurityLevel("maximum");
        setSessionTimeout(30); // Admins get longer sessions
      } else if (user.role === "manager") {
        setSecurityLevel("high");
        setSessionTimeout(20); // Managers get medium sessions
      } else {
        setSecurityLevel("standard");
        setSessionTimeout(15); // Regular users get standard sessions
      }
      
      // Log security level change
      logSecurityEvent({
        type: "security_level_set",
        userId: user.id,
        details: {
          securityLevel: securityLevel,
          sessionTimeout: sessionTimeout,
          timestamp: new Date().toISOString()
        }
      });
    }
  }, [user]);
  
  // Set up activity tracking from browser events
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const activityEvents = ["mousedown", "keydown", "touchstart", "scroll"];
    
    const trackUserActivity = () => {
      updateLastActivity();
    };
    
    // Add event listeners
    activityEvents.forEach(event => {
      window.addEventListener(event, trackUserActivity);
    });
    
    // Clean up event listeners
    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, trackUserActivity);
      });
    };
  }, [isAuthenticated]);
  
  // Value to be provided to context consumers
  const contextValue: SecurityContextType = {
    securityLevel,
    lastActivity,
    updateLastActivity,
    isSessionExpired,
    setIsSessionExpired,
    sessionTimeout,
    extendSession
  };
  
  return (
    <SecurityContext.Provider value={contextValue}>
      {children}
    </SecurityContext.Provider>
  );
};

// Custom hook for consuming the security context
export const useSecurity = (): SecurityContextType => {
  const context = useContext(SecurityContext);
  if (context === undefined) {
    throw new Error("useSecurity must be used within a SecurityProvider");
  }
  return context;
};

// Export security utility functions
export const checkPermissions = (userPermissions: string[], requiredPermission: string): boolean => {
  return userPermissions.includes(requiredPermission) || userPermissions.includes("manage_all");
};
