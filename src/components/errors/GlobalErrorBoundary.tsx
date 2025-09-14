
import React, { Component, ErrorInfo } from "react";
import { captureError } from "@/lib/monitoring";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Link } from "react-router-dom";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export default class GlobalErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
      errorInfo: null
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log error details for administrators but display a user-friendly message
    this.setState({
      error,
      errorInfo
    });
    
    // Log error to monitoring service
    captureError(error, {
      componentStack: errorInfo.componentStack,
      source: "ErrorBoundary"
    });
    
    // Additional logging in development mode only
    if (process.env.NODE_ENV !== "production") {
      console.error("[Component Error]", error);
      console.error("[Component Stack]", errorInfo.componentStack);
    }
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render() {
    const { hasError } = this.state;
    const { children, fallback } = this.props;

    if (hasError) {
      // Use custom fallback if provided
      if (fallback) {
        return fallback;
      }

      // User-friendly error UI
      return (
        <div className="flex h-screen w-full items-center justify-center bg-background p-6">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="flex justify-center">
              <div className="bg-red-100 rounded-full p-4">
                <AlertTriangle className="h-12 w-12 text-red-600" />
              </div>
            </div>
            
            <h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
            
            <p className="text-muted-foreground">
              We apologize for the inconvenience. Our team has been notified and we're working to fix the issue.
            </p>
            
            {process.env.NODE_ENV !== "production" && this.state.error && (
              <div className="bg-muted p-4 rounded-md text-left overflow-auto max-h-32 text-sm">
                <p className="font-mono break-words">{this.state.error.message}</p>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={this.handleReload} className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh Page
              </Button>
              
              <Button variant="outline" asChild className="gap-2">
                <Link to="/dashboard">
                  <Home className="h-4 w-4" />
                  Go to Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return children;
  }
}
