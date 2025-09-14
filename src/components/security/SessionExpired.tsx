
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSecurity } from '@/contexts/SecurityContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { logSecurityEvent } from '@/lib/security';

export default function SessionExpired() {
  const { isAuthenticated, user } = useAuth();
  const { lastActivity, sessionTimeout, isSessionExpired, setIsSessionExpired, extendSession } = useSecurity();
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  
  // Check for session expiration
  useEffect(() => {
    if (!isAuthenticated || !user) return;
    
    let intervalId: NodeJS.Timeout;
    
    const checkSessionStatus = () => {
      const now = Date.now();
      const timeSinceLastActivity = now - lastActivity;
      const timeoutMs = sessionTimeout * 60 * 1000; // Convert min to ms
      
      // If close to expiring, show warning dialog
      if (timeSinceLastActivity > (timeoutMs * 0.8) && !isSessionExpired) {
        const remainingSecs = Math.round((timeoutMs - timeSinceLastActivity) / 1000);
        setTimeRemaining(remainingSecs > 0 ? remainingSecs : 0);
      }
      
      // If expired, mark as expired
      if (timeSinceLastActivity >= timeoutMs && !isSessionExpired) {
        setIsSessionExpired(true);
        setTimeRemaining(0);
        
        // Log event
        logSecurityEvent({
          type: 'session_expired',
          userId: user.id,
          details: {
            lastActivity: new Date(lastActivity).toISOString(),
            currentTime: new Date().toISOString()
          }
        });
      }
    };
    
    // Check every 30 seconds
    intervalId = setInterval(checkSessionStatus, 30000);
    
    return () => clearInterval(intervalId);
  }, [isAuthenticated, lastActivity, sessionTimeout, user, isSessionExpired, setIsSessionExpired]);
  
  // Handle session extension
  const handleExtendSession = () => {
    extendSession();
    setTimeRemaining(null);
    
    if (user) {
      logSecurityEvent({
        type: 'session_extended',
        userId: user.id,
        details: {
          timestamp: new Date().toISOString()
        }
      });
    }
    
    toast.success('Your session has been extended', {
      description: 'You can continue working now',
      duration: 3000
    });
  };
  
  // Handle session logout
  const handleLogout = () => {
    if (user) {
      logSecurityEvent({
        type: 'session_logout',
        userId: user.id,
        details: {
          timestamp: new Date().toISOString()
        }
      });
    }
    
    window.location.href = '/login';
  };
  
  return (
    <AlertDialog open={isSessionExpired || timeRemaining !== null}>
      <AlertDialogContent className="max-w-md animate-fade-in">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isSessionExpired ? 'Session Expired' : 'Session About to Expire'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isSessionExpired 
              ? 'Your session has expired due to inactivity. Please log in again to continue.'
              : `Your session will expire in ${timeRemaining} seconds due to inactivity. Would you like to extend your session?`
            }
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          {isSessionExpired ? (
            <AlertDialogAction onClick={handleLogout} className="bg-primary">
              Log In Again
            </AlertDialogAction>
          ) : (
            <>
              <AlertDialogCancel onClick={handleLogout}>Log Out</AlertDialogCancel>
              <AlertDialogAction onClick={handleExtendSession} className="bg-primary">
                Extend Session
              </AlertDialogAction>
            </>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
