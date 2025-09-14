
import { captureError } from "./monitoring";
import { toast } from "sonner";

/**
 * Global error handler that shows user-friendly messages while logging 
 * technical details for administrators.
 */
export const handleError = (
  error: unknown, 
  userMessage = "Something went wrong. Please try again later or contact support.",
  context: Record<string, any> = {}
): void => {
  // Log the full error details for administrators
  if (error instanceof Error) {
    captureError(error, {
      context,
      timestamp: new Date().toISOString(),
      ...context
    });
    
    // Log to console in development
    if (process.env.NODE_ENV !== "production") {
      console.error("[Error Details]", error);
      console.error("Error Context:", context);
    }
  } else {
    // Handle non-Error objects
    captureError(new Error(String(error)), {
      originalError: error,
      context,
      timestamp: new Date().toISOString(),
      ...context
    });
    
    if (process.env.NODE_ENV !== "production") {
      console.error("[Non-Error Exception]", error);
      console.error("Error Context:", context);
    }
  }
  
  // Show user-friendly toast message
  toast.error(userMessage);
};

/**
 * Creates an error handler with predefined context
 */
export const createErrorHandler = (contextData: Record<string, any>) => {
  return (error: unknown, userMessage?: string) => {
    handleError(error, userMessage, contextData);
  };
};

/**
 * HOC for wrapping async functions with error handling
 */
export const withErrorHandling = <T extends (...args: any[]) => Promise<any>>(
  fn: T,
  userMessage?: string,
  contextData: Record<string, any> = {}
): ((...args: Parameters<T>) => Promise<ReturnType<T> | undefined>) => {
  return async (...args: Parameters<T>): Promise<ReturnType<T> | undefined> => {
    try {
      return await fn(...args);
    } catch (error) {
      handleError(
        error,
        userMessage || "Something went wrong. Please try again later or contact support.",
        {
          functionName: fn.name,
          functionArgs: args,
          ...contextData
        }
      );
      return undefined;
    }
  };
};
