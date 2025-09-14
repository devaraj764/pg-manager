
// If this file doesn't exist, create it with the proper type definitions

export interface Outing {
  id: number;
  tenantId: number;
  tenantName: string;
  checkOutTime: string;
  checkInTime?: string;
  expectedReturnTime: string;
  status: "in" | "out" | "pending";
  purpose: string;
  destination?: string;
  notes?: string;
}

export interface Leave {
  id: number;
  tenantId: number;
  tenantName: string;
  fromDate: string;
  toDate: string;
  status: "pending" | "approved" | "rejected";
  type: string;
  reason: string;
  destination?: string;
  contactNumber?: string;
  approvedBy?: string;
  approvedAt?: string;
  comments?: string;
}
