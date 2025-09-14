import React, { useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { TenantFee } from "@/types/finances";
import { MobileTenantFeeTable } from "@/components/finances/MobileTenantFeeTable";
import { DesktopTenantFeeTable } from "@/components/finances/DesktopTenantFeeTable";
import { RecordTenantPaymentForm } from "@/components/finances/RecordTenantPaymentForm";
import { FinancialSummaryCards } from "@/components/finances/FinancialSummaryCards";
import { toast } from "sonner";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  IndianRupee, 
  Plus, 
  FileDown,
  FilePlus2,
  Search,
  RefreshCw
} from "lucide-react";

// Mock data for tenant fees
const mockTenantFees: TenantFee[] = [
  {
    tenantId: 1,
    name: "Ananya Sharma",
    room: "Room 101",
    floor: "1",
    rentAmount: 12000,
    pendingAmount: 0,
    dueDate: "05 Apr 2025",
    status: "Paid",
    lastPaymentDate: "02 Apr 2025",
    accessStatus: "active"
  },
  {
    tenantId: 2,
    name: "Vikram Patel",
    room: "Room 203",
    floor: "2",
    rentAmount: 14000,
    pendingAmount: 14000,
    dueDate: "05 Apr 2025",
    status: "Pending",
    accessStatus: "active"
  },
  {
    tenantId: 3,
    name: "Pooja Reddy",
    room: "Room 305",
    floor: "3",
    rentAmount: 15000,
    pendingAmount: 7500,
    dueDate: "05 Apr 2025",
    status: "Partially Paid",
    lastPaymentDate: "20 Mar 2025",
    accessStatus: "pending"
  },
  {
    tenantId: 4,
    name: "Ravi Kumar",
    room: "Room 402",
    floor: "4",
    rentAmount: 13000,
    pendingAmount: 13000,
    dueDate: "25 Mar 2025",
    status: "Overdue",
    accessStatus: "deactivated"
  },
  {
    tenantId: 5,
    name: "Meera Joshi",
    room: "Room 105",
    floor: "1",
    rentAmount: 12000,
    pendingAmount: 0,
    dueDate: "05 Apr 2025",
    status: "Paid",
    lastPaymentDate: "01 Apr 2025",
    accessStatus: "active"
  },
  {
    tenantId: 6,
    name: "Deepak Iyer",
    room: "Room 205",
    floor: "2",
    rentAmount: 14000,
    pendingAmount: 14000,
    dueDate: "05 Apr 2025",
    status: "Pending",
    accessStatus: "active"
  },
  {
    tenantId: 7,
    name: "Sunita Gupta",
    room: "Room 301",
    floor: "3",
    rentAmount: 15000,
    pendingAmount: 0,
    dueDate: "05 Apr 2025",
    status: "Paid",
    lastPaymentDate: "28 Mar 2025",
    accessStatus: "active"
  },
  {
    tenantId: 8,
    name: "Arjun Nair",
    room: "Room 404",
    floor: "4",
    rentAmount: 13000,
    pendingAmount: 6500,
    dueDate: "05 Apr 2025",
    status: "Partially Paid",
    lastPaymentDate: "22 Mar 2025",
    accessStatus: "active"
  }
];

// Mock financial summary data
const currentMonthSummary = {
  income: 48500,
  expenses: 25000,
  pending: 55000,
  profit: 23500
};

const previousMonthSummary = {
  income: 45000,
  expenses: 28000,
  pending: 10000,
  profit: 17000
};

export default function TenantFees() {
  const isMobile = useIsMobile();
  const [tenants, setTenants] = useState<TenantFee[]>(mockTenantFees);
  const [searchQuery, setSearchQuery] = useState("");
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<TenantFee | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showTenantSearch, setShowTenantSearch] = useState(false);
  const [tenantSearchQuery, setTenantSearchQuery] = useState("");

  // Filter tenants based on search query
  const filteredTenants = tenants.filter(tenant => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      tenant.name.toLowerCase().includes(query) ||
      tenant.room.toLowerCase().includes(query) ||
      (tenant.floor && tenant.floor.toLowerCase().includes(query))
    );
  });

  // Filter tenants for tenant search modal
  const searchedTenants = tenants.filter(tenant => {
    if (!tenantSearchQuery) return true;
    
    const query = tenantSearchQuery.toLowerCase();
    return (
      tenant.name.toLowerCase().includes(query) ||
      tenant.room.toLowerCase().includes(query) ||
      (tenant.floor && tenant.floor.toLowerCase().includes(query))
    );
  });

  // Handle payment recording
  const handleRecordPayment = (tenant: TenantFee) => {
    setSelectedTenant(tenant);
    setShowPaymentDialog(true);
  };

  // Handle add new payment with tenant search
  const handleAddNewPayment = () => {
    setShowTenantSearch(true);
  };

  // Handle tenant selection from search
  const handleTenantSelect = (tenant: TenantFee) => {
    setSelectedTenant(tenant);
    setShowTenantSearch(false);
    setShowPaymentDialog(true);
  };

  // Handle payment submission
  const handlePaymentSubmit = (tenantId: number, formValues: any) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Update tenant payment status
      const updatedTenants = tenants.map(tenant => {
        if (tenant.tenantId === tenantId) {
          const paymentAmount = parseFloat(formValues.amount);
          const newPendingAmount = Math.max(0, tenant.pendingAmount - paymentAmount);
          let newStatus: TenantFee["status"] = "Paid";
          
          if (newPendingAmount > 0) {
            newStatus = newPendingAmount === tenant.rentAmount ? "Pending" : "Partially Paid";
          }
          
          // Calculate paid amount
          const newPaidAmount = (tenant.paidAmount || 0) + paymentAmount;
          
          return {
            ...tenant,
            pendingAmount: newPendingAmount,
            paidAmount: newPaidAmount,
            status: newStatus,
            lastPaymentDate: new Date().toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })
          };
        }
        return tenant;
      });
      
      setTenants(updatedTenants);
      setShowPaymentDialog(false);
      setIsLoading(false);
      
      // Show success toast
      toast.success("Payment recorded successfully", {
        description: `₹${formValues.amount} payment recorded for ${selectedTenant?.name}.`,
      });
      
      // Show invoice toast if send invoice is enabled
      if (formValues.sendInvoice) {
        toast.success("Invoice sent successfully", {
          description: `Payment receipt sent to ${formValues.invoiceEmail || "tenant"}`,
        });
      }
    }, 1000);
  };

  // Handle viewing tenant details
  const handleViewDetails = (tenant: TenantFee) => {
    toast.info(`Viewing details for ${tenant.name}`);
    // In a real app, this would navigate to tenant details or open a modal
  };

  // Handle bulk operations
  const handleBulkOperation = (operation: string) => {
    toast.info(`${operation} feature coming soon`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tenant Fees</h1>
          <p className="text-muted-foreground">
            Manage tenant payments and fee collection
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          {!isMobile && (
            <>
              <Button size="sm" variant="outline" className="gap-2" onClick={() => handleBulkOperation("Refresh data")}>
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button size="sm" variant="outline" className="gap-2" onClick={() => handleBulkOperation("Export data")}>
                <FileDown className="h-4 w-4" />
                Export
              </Button>
              <Button size="sm" variant="outline" className="gap-2" onClick={() => handleBulkOperation("Create invoice")}>
                <FilePlus2 className="h-4 w-4" />
                Create Invoice
              </Button>
            </>
          )}
          <Button className="gap-2" onClick={handleAddNewPayment}>
            <Plus className="h-4 w-4" />
            Add Payment
          </Button>
        </div>
      </div>
      
      {/* Financial Summary */}
      <FinancialSummaryCards 
        currentMonthSummary={currentMonthSummary} 
        previousMonthSummary={previousMonthSummary}
      />
      
      {/* Tenant Fee Tables */}
      {isMobile ? (
        <MobileTenantFeeTable
          tenants={filteredTenants}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onRecordPayment={handleRecordPayment}
          onAddPayment={handleAddNewPayment}
        />
      ) : (
        <DesktopTenantFeeTable
          tenants={filteredTenants}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onRecordPayment={handleRecordPayment}
          onViewDetails={handleViewDetails}
          onViewAccessDetails={() => {}}
        />
      )}
      
      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className={isMobile ? "max-w-[95vw] p-4 rounded-xl" : "max-w-md p-6"}>
          <DialogHeader>
            <DialogTitle>Record Payment</DialogTitle>
            <DialogDescription>
              Record a payment for the selected tenant.
            </DialogDescription>
          </DialogHeader>
          
          {selectedTenant && (
            <RecordTenantPaymentForm
              tenant={selectedTenant}
              onSubmit={handlePaymentSubmit}
              onCancel={() => setShowPaymentDialog(false)}
            />
          )}
          
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-lg z-50">
              <div className="flex flex-col items-center gap-2">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/30 border-t-primary"></div>
                <p className="text-sm text-muted-foreground">Processing payment...</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      {/* Tenant Search Dialog */}
      <Dialog open={showTenantSearch} onOpenChange={setShowTenantSearch}>
        <DialogContent className={isMobile ? "max-w-[95vw] p-4 rounded-xl" : "max-w-md p-6"}>
          <DialogHeader>
            <DialogTitle>Find Tenant</DialogTitle>
            <DialogDescription>
              Search for a tenant to record payment.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search tenant name or room..."
                className="pl-9"
                value={tenantSearchQuery}
                onChange={(e) => setTenantSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
            
            <div className="max-h-[300px] overflow-y-auto space-y-2">
              {searchedTenants.length > 0 ? (
                searchedTenants.map((tenant) => (
                  <div
                    key={tenant.tenantId}
                    className="border rounded-md p-3 cursor-pointer hover:bg-muted transition-colors"
                    onClick={() => handleTenantSelect(tenant)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-sm">{tenant.name}</h4>
                        <p className="text-xs text-muted-foreground">{tenant.room}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Outstanding</p>
                        <p className={`text-sm font-medium ${tenant.pendingAmount > 0 ? "text-orange-600" : "text-green-600"}`}>
                          ₹{tenant.pendingAmount.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No tenants found</p>
                </div>
              )}
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTenantSearch(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
