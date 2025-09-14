
import React, { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useSecurity } from "@/contexts/SecurityContext";
import { logSecurityEvent } from "@/lib/security";

interface RoleBasedContentProps {
  children: React.ReactNode;
  requiredRoles?: string[];
  requiredPermissions?: string[];
  fallback?: React.ReactNode;
  logAccessAttempts?: boolean;
  forceAccessCheck?: boolean; // New prop to force access checks even after initial render
}

export default function RoleBasedContent({
  children,
  requiredRoles = [],
  requiredPermissions = [],
  fallback = null,
  logAccessAttempts = true,
  forceAccessCheck = false
}: RoleBasedContentProps) {
  const { user, hasPermission } = useAuth();
  const { securityLevel } = useSecurity();
  
  // If no user is logged in, show fallback
  if (!user) {
    return <>{fallback}</>;
  }
  
  // Check role-based access
  const hasRequiredRole = requiredRoles.length === 0 || requiredRoles.includes(user.role);
  
  // Check permission-based access
  const hasRequiredPermissions = requiredPermissions.length === 0 || 
    requiredPermissions.every(permission => hasPermission(permission));
  
  // Additional security checks for high/maximum security levels
  const passesSecurityLevelChecks = () => {
    if (securityLevel === "standard") return true;
    
    // For higher security levels, implement additional checks
    // For example, check IP address restrictions, time-based access, etc.
    return true; // Simplified for this example
  };
  
  // Show content only if user has required role, permissions and passes security checks
  const hasAccess = hasRequiredRole && hasRequiredPermissions && passesSecurityLevelChecks();
  
  // Use effect for continuous access checking if forceAccessCheck is true
  useEffect(() => {
    if (forceAccessCheck && logAccessAttempts) {
      // This will run on component mount and when dependencies change
      if (!hasAccess) {
        // Log unauthorized access attempt
        logSecurityEvent({
          type: "content_access_denied",
          userId: user.id,
          details: {
            requiredRoles,
            requiredPermissions,
            userRole: user.role,
            userPermissions: user.permissions || [],
            timestamp: new Date().toISOString()
          }
        });
      }
    }
  }, [forceAccessCheck, hasAccess, user, requiredRoles, requiredPermissions, logAccessAttempts]);
  
  // Log access attempts if enabled (one-time on initial render)
  if (logAccessAttempts && !forceAccessCheck && (requiredRoles.length > 0 || requiredPermissions.length > 0)) {
    if (!hasAccess) {
      // Log unauthorized access attempt
      logSecurityEvent({
        type: "content_access_denied",
        userId: user.id,
        details: {
          requiredRoles,
          requiredPermissions,
          userRole: user.role,
          userPermissions: user.permissions || []
        }
      });
    }
  }
  
  // Return appropriate content
  if (hasAccess) {
    return <>{children}</>;
  }
  
  // Otherwise show fallback content
  return <>{fallback}</>;
}
