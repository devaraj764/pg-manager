
export type UnitStatus = "Vacant" | "Occupied" | "Under Maintenance";

export interface UnitAmenity {
  id: number;
  name: string;
}

export interface UnitType {
  id: number;
  name: string;
  description?: string;
}

export interface Floor {
  id: number;
  name: string;
  propertyId: number;
}

export interface Bed {
  id: number;
  number: string;
  isOccupied: boolean;
  tenantId?: number | null;
  tenantName?: string | null;
}

export type RentFrequency = "Monthly" | "Weekly" | "Daily" | "Custom";

// Predefined sharing types
export type SharingType = "Single" | "Double" | "Triple" | "Quad" | "Other";

export interface Unit {
  id: number;
  number: string;
  property: string;
  propertyId: number;
  type: string;
  floor: string;
  floorId?: number;
  rent: number;
  perHeadRent?: number;  // For per-person rent
  rentFrequency: RentFrequency;  // Added field for rent frequency
  customFrequencyDays?: number;  // For custom frequency in days
  status: UnitStatus;
  tenant: string | null;
  tenantId?: number | null;
  amenities: string[];
  area: string;
  description: string;
  securityDeposit: number;
  lastMaintenanceDate: string;
  totalBeds: number;
  occupiedBeds: number;
  beds?: Bed[];
  sharingType: SharingType;
  customSharingType?: string; // For custom sharing type (e.g., "Eight Sharing")
}
