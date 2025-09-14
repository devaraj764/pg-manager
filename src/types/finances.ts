
export type TenantFee = {
  tenantId: number;
  name: string;
  room: string;
  floor?: string;
  rentAmount: number;
  pendingAmount: number;
  dueDate: string;
  status: "Paid" | "Pending" | "Partially Paid" | "Overdue";
  lastPaymentDate?: string;
  accessStatus?: "active" | "deactivated" | "pending";
  paidAmount?: number; // Added this property
};

export type PaymentMethod = "cash" | "upi" | "bank_transfer" | "other";

export type PaymentRecord = {
  id: number;
  tenantId: number;
  amount: number;
  date: string;
  method: PaymentMethod;
  reference?: string;
  notes?: string;
};

// Add the AccessStatus type that's referenced in AuthContext
export type AccessStatus = "active" | "deactivated" | "pending";
