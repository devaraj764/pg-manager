
/**
 * Security utilities for the PG management system
 */

// Password security utilities
export const hashPassword = async (password: string): Promise<string> => {
  // In a real-world app, this would use bcrypt or similar
  // This is a basic simulation for demo purposes
  return btoa(`hashed_${password}_${Date.now()}`);
};

export const verifyPassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  // In a real-world app, this would verify with bcrypt or similar
  // This is a basic simulation for demo purposes
  return true;
};

// Security logging
export const logSecurityEvent = (event: {
  type: string;
  userId?: string;
  details: Record<string, any>;
}): void => {
  // In production, this would send to a secure logging service
  console.log(`SECURITY EVENT: ${event.type}`, {
    timestamp: new Date().toISOString(),
    userId: event.userId || "anonymous",
    ...event.details,
  });
};

// CSRF protection
export const generateCsrfToken = (): string => {
  // In production, use a proper CSRF library
  return `csrf_${Math.random().toString(36).substring(2, 15)}`;
};

export const validateCsrfToken = (token: string): boolean => {
  // In production, verify against stored token
  return token.startsWith("csrf_");
};

// Store CSRF token - ensure this function name matches imports in Login.tsx
export const storeCSRFToken = (token: string): void => {
  // Store token in localStorage for simplicity in this demo
  // In production, use HttpOnly cookies
  localStorage.setItem("csrf_token", token);
};

// Access events tracking
interface AccessEvent {
  userId: string;
  resourceType: string;
  resourceId?: string;
  action: "view" | "edit" | "delete" | "create" | "access_granted" | "access_denied";
  timestamp: string;
  details?: Record<string, any>;
}

export const trackAccessEvent = (event: AccessEvent): void => {
  // In production, store in a database
  console.log(`ACCESS EVENT: ${event.action} by ${event.userId} on ${event.resourceType}`);
};

// Input sanitization
export const sanitizeInput = (input: string): string => {
  // In production, use a proper sanitization library
  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

// User access token management
interface AccessToken {
  token: string;
  expiresAt: number;
  userId: string;
}

let currentAccessToken: AccessToken | null = null;

export const generateAccessToken = (userId: string): AccessToken => {
  const token = `token_${Math.random().toString(36).substring(2, 15)}`;
  const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutes

  currentAccessToken = {
    token,
    expiresAt,
    userId,
  };

  return currentAccessToken;
};

export const validateAccessToken = (token: string): boolean => {
  if (!currentAccessToken) return false;
  if (currentAccessToken.token !== token) return false;
  if (currentAccessToken.expiresAt < Date.now()) return false;

  return true;
};

export const refreshAccessToken = (userId: string): AccessToken => {
  return generateAccessToken(userId);
};

// Additional security functions
export const isStrongPassword = (password: string): boolean => {
  // Minimum 8 characters, uppercase, lowercase, number, symbol
  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return strongPasswordRegex.test(password);
};

// Password schema for validation (added for settings page)
export const passwordSchema = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecial: true
};

export const sanitizeQueryParams = (params: Record<string, string>): Record<string, string> => {
  const sanitized: Record<string, string> = {};
  for (const key in params) {
    sanitized[key] = sanitizeInput(params[key]);
  }
  return sanitized;
};

// Access control types and functions
export type UserAccessStatus = "active" | "deactivated" | "pending_deactivation" | "suspended";

export interface AccessStatusUpdate {
  userId: string;
  status: UserAccessStatus;
  reason: string;
  updatedBy: string;
  expiresAt?: number; // For temporary deactivations
  updatedAt?: number; // Added this to fix the error
}

// Record of access status updates for audit trail
const accessStatusHistory: AccessStatusUpdate[] = [];

export const updateUserAccessStatus = (update: AccessStatusUpdate): void => {
  // In production, update in database
  const updatedRecord = {
    ...update,
    updatedAt: Date.now(),
  };
  
  accessStatusHistory.push(updatedRecord);
  
  // Log the access status change
  logSecurityEvent({
    type: "access_status_update",
    userId: update.userId,
    details: {
      status: update.status,
      reason: update.reason,
      updatedBy: update.updatedBy,
      expiresAt: update.expiresAt,
    },
  });
};

export const getUserAccessStatusHistory = (userId: string): AccessStatusUpdate[] => {
  return accessStatusHistory.filter(update => update.userId === userId);
};

// Export the access status history for admin monitoring
export const getAccessStatusHistory = (): AccessStatusUpdate[] => {
  return [...accessStatusHistory];
};
