import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase, signInWithEmail, signOut, getCurrentUser } from "@/lib/supabase";
import { Session, User as SupabaseUser } from "@supabase/supabase-js";
import { AccessStatus } from "@/types/finances";

// Define user roles
export type UserRole = "admin" | "manager" | "staff" | "viewer" | "tenant";

// Define user interface that combines Supabase user with profile data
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
  session: Session | null;
}

// Create auth context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const SupabaseAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [tokenRefreshTimestamp, setTokenRefreshTimestamp] = useState<number>(Date.now());
  const navigate = useNavigate();

  // Initialize auth state from Supabase
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session: initialSession } }) => {
      setSession(initialSession);
      if (initialSession?.user) {
        loadUserProfile(initialSession.user);
      } else {
        setIsLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      
      if (event === 'SIGNED_IN' && session?.user) {
        await loadUserProfile(session.user);
        setTokenRefreshTimestamp(Date.now());
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setIsLoading(false);
      } else if (event === 'TOKEN_REFRESHED' && session?.user) {
        setTokenRefreshTimestamp(Date.now());
        await loadUserProfile(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load user profile from profiles table
  const loadUserProfile = async (supabaseUser: SupabaseUser) => {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', supabaseUser.id)
        .single();

      if (error) {
        // If profile doesn't exist, create a basic one
        if (error.code === 'PGRST116') {
          const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: supabaseUser.id,
              name: supabaseUser.user_metadata?.name || supabaseUser.email?.split('@')[0] || 'User',
              email: supabaseUser.email || '',
              role: 'viewer',
              permissions: [],
            })
            .select()
            .single();

          if (insertError) {
            console.error('Error creating profile:', insertError);
            setIsLoading(false);
            return;
          }
          profile = newProfile;
        } else {
          console.error('Error loading profile:', error);
          setIsLoading(false);
          return;
        }
      }

      if (profile) {
        const userData: User = {
          id: profile.id,
          name: profile.name,
          email: profile.email,
          role: profile.role as UserRole,
          avatar: profile.avatar_url || undefined,
          lastLogin: new Date(),
          permissions: profile.permissions || [],
          accessStatus: profile.access_status as AccessStatus,
        };

        setUser(userData);
      }
    } catch (error) {
      console.error('Error in loadUserProfile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Login function using Supabase Auth
  const login = async (email: string, password: string, rememberMe = false): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      const { user: authUser, session: authSession } = await signInWithEmail(email, password);
      
      if (authUser && authSession) {
        // Set session persistence based on rememberMe
        if (!rememberMe) {
          // For session-only persistence, we rely on Supabase's default behavior
          // The session will expire when the browser closes
        }
        
        setSession(authSession);
        await loadUserProfile(authUser);
        
        // Log successful login
        logSecurityEvent({
          type: "login_success",
          userId: authUser.id,
          details: { email: authUser.email, timestamp: new Date().toISOString() }
        });
        
        toast.success("Logged in successfully");
        return true;
      }
      
      return false;
    } catch (error: any) {
      console.error("Login error:", error);
      
      // Log failed login attempt
      logSecurityEvent({
        type: "login_failure",
        details: { 
          email: email, 
          reason: error.message || "unknown_error", 
          timestamp: new Date().toISOString() 
        }
      });
      
      // Show user-friendly error messages
      if (error.message?.includes('Invalid login credentials')) {
        toast.error("Invalid email or password");
      } else if (error.message?.includes('Email not confirmed')) {
        toast.error("Please verify your email before signing in");
      } else {
        toast.error("Login failed. Please try again.");
      }
      
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const handleLogout = async () => {
    try {
      // Log the logout event
      if (user) {
        logSecurityEvent({
          type: "logout",
          userId: user.id,
          details: { email: user.email, timestamp: new Date().toISOString() }
        });
      }
      
      await signOut();
      setUser(null);
      setSession(null);
      
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Error during logout");
    }
  };

  // Check if user has specific permission
  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return user.permissions.includes(permission) || user.permissions.includes("manage_all");
  };

  // Update user profile
  const updateUser = async (userData: Partial<User>) => {
    if (!user) return;
    
    try {
      // Update in database
      const { error } = await supabase
        .from('profiles')
        .update({
          name: userData.name,
          role: userData.role,
          avatar_url: userData.avatar,
          permissions: userData.permissions,
          access_status: userData.accessStatus,
        })
        .eq('id', user.id);

      if (error) throw error;

      // Update local state
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      
      // Log user update
      logSecurityEvent({
        type: "user_updated",
        userId: user.id,
        details: { fields: Object.keys(userData), timestamp: new Date().toISOString() }
      });
      
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error("Update user error:", error);
      toast.error("Failed to update profile");
    }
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
    // In production, you might want to store these in a separate logs table
    console.log("SECURITY EVENT:", event);
    
    // Optionally store in Supabase (create a security_logs table)
    // supabase.from('security_logs').insert(event);
  };

  const contextValue: AuthContextType = {
    user,
    isAuthenticated: !!user && !!session,
    isLoading,
    login,
    logout: handleLogout,
    hasPermission,
    updateUser,
    isPasswordValid,
    tokenRefreshTimestamp,
    session,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

// Custom hook for using auth
export const useSupabaseAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useSupabaseAuth must be used within a SupabaseAuthProvider");
  }
  return context;
};