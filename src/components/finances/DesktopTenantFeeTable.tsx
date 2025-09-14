
import React, { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  IndianRupee
} from "lucide-react";
import { TenantFee } from "@/types/finances";
import { cn } from "@/lib/utils";

interface DesktopTenantFeeTableProps {
  tenants: TenantFee[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onRecordPayment: (tenant: TenantFee) => void;
  onViewDetails: (tenant: TenantFee) => void;
  onViewAccessDetails: (tenant: TenantFee) => void;
}

export function DesktopTenantFeeTable({
  tenants,
  searchQuery,
  onSearchChange,
  onRecordPayment,
  onViewDetails,
  onViewAccessDetails
}: DesktopTenantFeeTableProps) {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof TenantFee;
    direction: 'asc' | 'desc';
  } | null>(null);

  // Handle sorting
  const requestSort = (key: keyof TenantFee) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Apply sorting to tenants
  const sortedTenants = React.useMemo(() => {
    let sortableTenants = [...tenants];
    if (sortConfig !== null) {
      sortableTenants.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (aValue === null || aValue === undefined) return sortConfig.direction === 'asc' ? -1 : 1;
        if (bValue === null || bValue === undefined) return sortConfig.direction === 'asc' ? 1 : -1;
        
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableTenants;
  }, [tenants, sortConfig]);

  // Function to get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-500/10 text-green-600 hover:bg-green-500/20 border-green-500/20";
      case "Partially Paid":
        return "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border-amber-500/20";
      case "Pending":
        return "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 border-blue-500/20";
      case "Overdue":
        return "bg-red-500/10 text-red-600 hover:bg-red-500/20 border-red-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 w-full max-w-sm">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search tenants or rooms..."
              className="pl-9 w-full bg-background border-border"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">
                <div 
                  className="flex items-center gap-1 cursor-pointer"
                  onClick={() => requestSort('name')}
                >
                  Tenant
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead>
                <div 
                  className="flex items-center gap-1 cursor-pointer"
                  onClick={() => requestSort('room')}
                >
                  Room
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead>
                <div 
                  className="flex items-center gap-1 cursor-pointer"
                  onClick={() => requestSort('dueDate')}
                >
                  Due Date
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead className="text-right">
                <div 
                  className="flex items-center justify-end gap-1 cursor-pointer"
                  onClick={() => requestSort('rentAmount')}
                >
                  Rent Amount
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead className="text-right">
                <div 
                  className="flex items-center justify-end gap-1 cursor-pointer"
                  onClick={() => requestSort('pendingAmount')}
                >
                  Pending
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead className="text-center">
                <div 
                  className="flex items-center justify-center gap-1 cursor-pointer"
                  onClick={() => requestSort('status')}
                >
                  Status
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedTenants.length > 0 ? (
              sortedTenants.map((tenant) => (
                <TableRow key={tenant.tenantId}>
                  <TableCell className="font-medium">
                    {tenant.name}
                  </TableCell>
                  <TableCell>{tenant.room}</TableCell>
                  <TableCell>{tenant.dueDate}</TableCell>
                  <TableCell className="text-right">₹{tenant.rentAmount.toLocaleString('en-IN')}</TableCell>
                  <TableCell className="text-right">
                    {tenant.pendingAmount > 0 ? (
                      <span className="text-amber-600">
                        ₹{tenant.pendingAmount.toLocaleString('en-IN')}
                      </span>
                    ) : (
                      <span className="text-green-600">₹0</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "font-normal",
                        getStatusColor(tenant.status)
                      )}
                    >
                      {tenant.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {tenant.status !== "Paid" && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => onRecordPayment(tenant)}
                        className="gap-1 h-8 text-primary"
                      >
                        <IndianRupee className="h-3.5 w-3.5" />
                        Record Payment
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
