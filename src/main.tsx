
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { Toaster } from "sonner";
import { AuthProvider } from "./contexts/AuthContext";
import { SecurityProvider } from "./contexts/SecurityContext";
import { I18nProvider } from "./contexts/I18nContext";
import SecurityHeaders from "./components/security/SecurityHeaders";
import GlobalErrorBoundary from "./components/errors/GlobalErrorBoundary";
import SessionExpired from "./components/security/SessionExpired";
import { initializeMonitoring } from "./lib/monitoring";
import { initializeEnhancedMonitoring } from "./lib/enhancedMonitoring";
import { registerServiceWorker } from "./serviceWorkerRegistration";
import { handleError } from "./lib/errorHandling";

// Initialize performance, security and error monitoring
initializeMonitoring();

// Initialize enhanced monitoring for production environments
if (process.env.NODE_ENV === 'production') {
  initializeEnhancedMonitoring();
  
  // Register service worker for offline support and caching
  registerServiceWorker();
  
  // Add production-only error handling
  window.addEventListener('error', (event) => {
    // Prevent default browser error UI
    event.preventDefault();
    
    // Log error details for administrators but show user-friendly message
    handleError(event.error, "Something went wrong. Our team has been notified.", {
      source: "window.onerror",
      errorMessage: event.message,
      filename: event.filename,
      lineNumber: event.lineno,
      columnNumber: event.colno
    });
  });
  
  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    // Log error details for administrators but show user-friendly message
    handleError(
      event.reason instanceof Error ? event.reason : new Error(String(event.reason)),
      "Something went wrong. Our team has been notified.",
      { source: "unhandledRejection" }
    );
  });
}

// Create root outside of StrictMode to prevent potential hook issues
const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <BrowserRouter>
    <GlobalErrorBoundary>
      <I18nProvider>
        <AuthProvider>
          <SecurityProvider>
            <SecurityHeaders />
            <App />
            <SessionExpired />
            <Toaster 
              position="top-right" 
              richColors 
              closeButton 
              toastOptions={{
                duration: 4000,
                className: "toast-enhanced",
              }}
            />
          </SecurityProvider>
        </AuthProvider>
      </I18nProvider>
    </GlobalErrorBoundary>
  </BrowserRouter>
);
