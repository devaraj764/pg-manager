
import React from "react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ShieldAlert, ArrowLeft, AlertOctagon } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Unauthorized() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="mx-auto max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-red-100 p-6">
            <ShieldAlert className="h-12 w-12 text-red-600" />
          </div>
        </div>
        <h1 className="mb-2 text-2xl font-bold tracking-tight">Access Denied</h1>
        <p className="mb-6 text-muted-foreground">
          You don't have permission to access this page. This security event has been logged.
        </p>
        
        <div className="flex flex-col gap-4">
          <div className="rounded-lg border bg-card p-4 text-left shadow-sm">
            <div className="mb-2 flex items-center gap-2">
              <AlertOctagon className="h-5 w-5 text-amber-500" />
              <span className="font-medium">Security Notice</span>
            </div>
            <p className="text-sm text-muted-foreground">
              If you believe you should have access to this resource, please contact your system administrator.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="outline" 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
            
            <Button asChild>
              <Link to="/dashboard">Go to Dashboard</Link>
            </Button>
          </div>
          
          {user && (
            <Button variant="ghost" onClick={logout} className="mt-2 text-red-500 hover:text-red-600 hover:bg-red-50">
              Sign Out
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
