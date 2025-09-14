
import React, { useState } from "react";
import { Search, Plus, IndianRupee, Clock, ArrowUpDown, Filter, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { TenantFee } from "@/types/finances";

interface MobileTenantFeeTableProps {
  tenants: TenantFee[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onRecordPayment: (tenant: TenantFee) => void;
  onAddPayment: () => void;
}

export function MobileTenantFeeTable({
  tenants,
  searchQuery,
  onSearchChange,
  onRecordPayment,
  onAddPayment
}: MobileTenantFeeTableProps) {
  // Add state for filters
  const [filters, setFilters] = useState({
    status: "all",
    floor: "all",
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get unique floors from tenants
  const uniqueFloors = ["all", ...new Set(tenants.filter(tenant => tenant.floor).map(tenant => tenant.floor as string))];

  // Apply filters to tenants
  const filteredTenants = tenants.filter(tenant => {
    // Skip filtering if set to "all"
    if (filters.status !== "all" && tenant.status !== filters.status) {
      return false;
    }
    
    if (filters.floor !== "all" && tenant.floor !== filters.floor) {
      return false;
    }
    
    return true;
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      status: "all",
      floor: "all",
    });
    setIsFilterOpen(false);
  };

  const activeFilterCount = Object.entries(filters).filter(
    ([key, value]) => value !== "all"
  ).length;

  return (
    <div className="space-y-4">
      {/* Mobile Search and Add Payment */}
      <div className="sticky top-0 pt-2 pb-3 z-10 bg-background">
        <div className="flex items-center gap-2 mb-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search tenant or unit..."
              className="pl-9 h-10 bg-background border-border"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <PopoverTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="h-10 gap-1.5"
              >
                <Filter className="h-4 w-4" />
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="h-5 px-1 bg-primary text-primary-foreground">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-4 z-50" align="end">
              <div className="space-y-4">
                <h4 className="font-medium">Filter Payments</h4>
                <Separator />
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select
                    value={filters.status}
                    onValueChange={(value) => handleFilterChange("status", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="Paid">Paid</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Partially Paid">Partially Paid</SelectItem>
                      <SelectItem value="Overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Floor</label>
                  <Select
                    value={filters.floor}
                    onValueChange={(value) => handleFilterChange("floor", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Floors" />
                    </SelectTrigger>
                    <SelectContent>
                      {uniqueFloors.map(floor => (
                        <SelectItem key={floor} value={floor}>
                          {floor === "all" ? "All Floors" : `Floor ${floor}`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between pt-2">
                  <Button variant="outline" size="sm" onClick={resetFilters}>
                    <X className="h-4 w-4 mr-2" />
                    Reset Filters
                  </Button>
                  <Button size="sm" onClick={() => setIsFilterOpen(false)}>
                    Apply Filters
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Button 
            onClick={onAddPayment} 
            size="sm" 
            className="h-10 whitespace-nowrap gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Add Payment
          </Button>
        </div>
      </div>

      {/* Modern Mobile Table List */}
      {filteredTenants.length > 0 ? (
        <ScrollArea className="h-[calc(100vh-240px)]">
          <Table className="min-w-full">
            <TableHeader className="sticky top-0 bg-background">
              <TableRow>
                <TableHead className="w-[40%]">Tenant/Room</TableHead>
                <TableHead className="w-[30%] text-right">Amount</TableHead>
                <TableHead className="w-[30%] text-right">Status/Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTenants.map((tenant) => (
                <TableRow key={tenant.tenantId} className="hover:bg-muted/30">
                  <TableCell className="py-3">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8 border">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                          {tenant.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{tenant.name}</p>
                        <p className="text-xs text-muted-foreground">{tenant.room}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">₹{tenant.rentAmount.toLocaleString('en-IN')}</p>
                      {tenant.status !== "Paid" && (
                        <p className="text-xs text-amber-600">
                          Due: ₹{tenant.pendingAmount.toLocaleString('en-IN')}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex flex-col items-end gap-1">
                      <Badge 
                        variant={
                          tenant.status === "Paid" ? "outline" : 
                          tenant.status === "Pending" ? "default" : 
                          tenant.status === "Partially Paid" ? "secondary" : "destructive"
                        } 
                        className={cn(
                          "text-xs px-2 py-0.5",
                          tenant.status === "Paid" && "bg-green-500/10 text-green-500 border-green-500/20"
                        )}
                      >
                        {tenant.status}
                      </Badge>
                      
                      <div className="flex items-center gap-1">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => onRecordPayment(tenant)} 
                          className="text-xs h-7 px-2 text-primary border-primary/30 hover:bg-primary/10"
                        >
                          <IndianRupee className="h-3 w-3 mr-1" />
                          Payment
                        </Button>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      ) : (
        <div className="text-center py-12 border rounded-lg bg-muted/20">
          <Clock className="mx-auto h-12 w-12 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium mb-1">No payments found</h3>
          <p className="text-sm text-muted-foreground mb-4">No tenants match your search or filter criteria.</p>
          {activeFilterCount > 0 && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={resetFilters}
              className="mx-auto"
            >
              <X className="h-4 w-4 mr-2" />
              Reset Filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
