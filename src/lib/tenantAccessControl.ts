
import { TenantFee } from "@/types/finances";

// Determine if a tenant should have access deactivated based on payment status
export const shouldDeactivateTenant = (tenant: TenantFee): boolean => {
  if (tenant.status === "Paid") return false;
  
  // If payment is overdue or pending for more than 7 days, deactivate access
  if (tenant.status === "Overdue") return true;
  
  // Check if due date is more than 7 days ago
  const dueDate = new Date(tenant.dueDate);
  const today = new Date();
  const daysDifference = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
  
  return daysDifference > 7;
};

// Reactivate tenant access when payment is made
export const reactivateTenantAccess = (tenant: TenantFee): void => {
  // In a real application, this would call an API to update the tenant's access
  console.log(`Reactivating access for tenant: ${tenant.name}`);
  // API call would go here
};

// Deactivate tenant access when payment is severely overdue
export const deactivateTenantAccess = (tenant: TenantFee): void => {
  // In a real application, this would call an API to update the tenant's access
  console.log(`Deactivating access for tenant: ${tenant.name}`);
  // API call would go here
};
