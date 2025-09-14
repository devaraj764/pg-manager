
import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useSecurity } from "@/contexts/SecurityContext";
import { startRouteChangeTimer, endRouteChangeTimer } from "@/lib/monitoring";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { LockIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PrivateRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
  checkTenantAccess?: boolean; // New prop to check if tenant access is active
}

export default function PrivateRoute({ 
  children, 
  requiredPermission,
  checkTenantAccess = false
}: PrivateRouteProps) {
  const { isAuthenticated, isLoading, user, hasPermission } = useAuth();
  const { updateLastActivity } = useSecurity();
  const location = useLocation();
  
  // Track performance for route changes
  useEffect(() => {
    // End the timer for the previous route change
    endRouteChangeTimer(location.pathname);
    // Start timer for next route change
    startRouteChangeTimer();
    
    // Update last activity timestamp when route changes
    if (isAuthenticated) {
      updateLastActivity();
    }
  }, [location.pathname, isAuthenticated, updateLastActivity]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/30 border-t-primary"></div>
          <p className="text-sm text-muted-foreground">Loading secure environment...</p>
        </div>
      </div>
    );
  }

  // Not authenticated, redirect to login
  if (!isAuthenticated) {
    // Remember where the user was trying to go for a better UX after login
    const returnTo = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?returnTo=${returnTo}`} replace />;
  }

  // If a specific permission is required, check for it
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  // Check tenant access if required and user is a tenant with accessStatus property
  if (checkTenantAccess && user?.role === "tenant" && user?.accessStatus === "deactivated") {
    return (
      <div className="flex h-screen w-full items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Alert variant="destructive" className="mb-4">
            <LockIcon className="h-4 w-4" />
            <AlertTitle>Access Deactivated</AlertTitle>
            <AlertDescription>
              Your access has been deactivated due to payment issues. Please contact management or make a payment to restore access.
            </AlertDescription>
          </Alert>
          
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={() => window.location.href = '/support'}>
              Contact Support
            </Button>
            <Button onClick={() => window.location.href = '/tenant-fees'}>
              Make Payment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // User is authenticated and has required permissions
  return <>{children}</>;
}
