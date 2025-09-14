
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CheckCircle2, AlertTriangle, Clock, Search, Filter, CalendarIcon, IndianRupee, LockIcon, UnlockIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import TenantAccessStatus from "./TenantAccessStatus";
import { TenantFee } from "@/types/finances";
import { shouldDeactivateTenant } from "@/lib/tenantAccessControl";

interface TenantFeeScheduleProps {
  currentMonth: Date;
  onMonthChange: (date: Date) => void;
  onRecordPayment: (tenant: TenantFee) => void;
  onSendReminder: (tenant: TenantFee) => void;
  onViewPaymentHistory: (tenant: TenantFee) => void;
  tenants?: TenantFee[];
}

export function TenantFeeSchedule({
  currentMonth,
  onMonthChange,
  onRecordPayment,
  onSendReminder,
  onViewPaymentHistory,
  tenants
}: TenantFeeScheduleProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"name" | "dueDate" | "amount" | "status">("dueDate");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedTenant, setSelectedTenant] = useState<TenantFee | null>(null);
  const [showAccessDetails, setShowAccessDetails] = useState(false);
  const { toast } = useToast();

  // Placeholder for when no tenants are passed as props
  const [tenantsData, setTenantsData] = useState<TenantFee[]>([
    {
      tenantId: 1,
      name: "Rahul Sharma",
      room: "Room 101",
      floor: "1",
      rentAmount: 12000,
      dueDate: "05 Apr 2025",
      status: "Paid",
      pendingAmount: 0,
      paidAmount: 12000,
      lastPaymentDate: "02 Apr 2025"
    },
    {
      tenantId: 2,
      name: "Anjali Joshi",
      room: "Flat 201",
      floor: "2",
      rentAmount: 28000,
      dueDate: "05 Apr 2025",
      status: "Pending",
      pendingAmount: 28000,
      paidAmount: 0
    },
    {
      tenantId: 3,
      name: "Priya Singh",
      room: "Room 205",
      floor: "2",
      rentAmount: 18000,
      dueDate: "05 Apr 2025",
      status: "Partially Paid",
      pendingAmount: 8000,
      paidAmount: 10000,
      lastPaymentDate: "03 Apr 2025"
    },
    {
      tenantId: 4,
      name: "Aman Verma",
      room: "Room 103",
      floor: "1",
      rentAmount: 15000,
      dueDate: "05 Apr 2025",
      status: "Overdue",
      pendingAmount: 15000,
      paidAmount: 0
    },
    {
      tenantId: 5,
      name: "Deepak Sharma",
      room: "Room 303",
      floor: "3",
      rentAmount: 22000,
      dueDate: "05 Apr 2025",
      status: "Pending",
      pendingAmount: 22000,
      paidAmount: 0
    }
  ]);

  const tenantsToUse = tenants || tenantsData;

  // Updated filtering to include access status
  const filteredTenants = tenantsToUse.filter(tenant => {
    if (searchQuery && !tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !tenant.room.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    if (statusFilter !== "all" && tenant.status !== statusFilter) {
      return false;
    }
    
    return true;
  });

  // Updated sorting with access status consideration
  const sortedTenants = [...filteredTenants].sort((a, b) => {
    if (sortBy === "name") {
      return sortOrder === "asc" 
        ? a.name.localeCompare(b.name) 
        : b.name.localeCompare(a.name);
    } else if (sortBy === "dueDate") {
      const dateA = new Date(a.dueDate.replace(/(\d+) ([A-Za-z]{3}) (\d{4})/, '$3-$2-$1'));
      const dateB = new Date(b.dueDate.replace(/(\d+) ([A-Za-z]{3}) (\d{4})/, '$3-$2-$1'));
      return sortOrder === "asc" ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime();
    } else if (sortBy === "amount") {
      return sortOrder === "asc" ? a.rentAmount - b.rentAmount : b.rentAmount - a.rentAmount;
    } else if (sortBy === "status") {
      const statusOrder = { "Overdue": 0, "Pending": 1, "Partially Paid": 2, "Paid": 3 };
      return sortOrder === "asc" 
        ? statusOrder[a.status] - statusOrder[b.status]
        : statusOrder[b.status] - statusOrder[a.status];
    }
    return 0;
  });

  const toggleSort = (field: "name" | "dueDate" | "amount" | "status") => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Paid":
        return "outline";
      case "Pending":
        return "default";
      case "Partially Paid":
        return "secondary";
      case "Overdue":
        return "destructive";
      default:
        return "default";
    }
  };

  const handleSendReminder = (tenant: TenantFee) => {
    onSendReminder(tenant);
    toast({
      title: "Reminder Sent",
      description: `Payment reminder sent to ${tenant.name}`,
    });
  };

  // Handle access status update
  const handleAccessUpdate = (tenantId: number, newStatus: "active" | "deactivated") => {
    // In a real app, this would call an API to update the database
    const updatedTenants = tenantsToUse.map(tenant => 
      tenant.tenantId === tenantId 
        ? { ...tenant, accessStatus: newStatus } 
        : tenant
    );
    
    // Update state if using the local data
    if (!tenants) {
      setTenantsData(updatedTenants);
    }
    
    // Close dialog if open
    setShowAccessDetails(false);
  };

  // View tenant access details
  const handleViewAccessDetails = (tenant: TenantFee) => {
    setSelectedTenant(tenant);
    setShowAccessDetails(true);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between">
          <CardTitle>Tenant Fee Schedule - {format(currentMonth, 'MMMM yyyy')}</CardTitle>
          <div className="flex flex-wrap gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="flex items-center">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(currentMonth, 'MMMM yyyy')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={currentMonth}
                  onSelect={(date) => date && onMonthChange(date)}
                  captionLayout="dropdown-buttons"
                  fromYear={2023}
                  toYear={2026}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Quick search by tenant name or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9"
              />
            </div>
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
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
      </CardHeader>
      
      <CardContent>
        {sortedTenants.length > 0 ? (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px] cursor-pointer" onClick={() => toggleSort("name")}>
                    <div className="flex items-center">
                      Tenant
                      {sortBy === "name" && (
                        <span className="ml-1">{sortOrder === "asc" ? "↑" : "↓"}</span>
                      )}
                    </div>
                  </TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Floor</TableHead>
                  <TableHead className="cursor-pointer" onClick={() => toggleSort("amount")}>
                    <div className="flex items-center">
                      Rent Amount
                      {sortBy === "amount" && (
                        <span className="ml-1">{sortOrder === "asc" ? "↑" : "↓"}</span>
                      )}
                    </div>
                  </TableHead>
                  <TableHead className="cursor-pointer" onClick={() => toggleSort("dueDate")}>
                    <div className="flex items-center">
                      Due Date
                      {sortBy === "dueDate" && (
                        <span className="ml-1">{sortOrder === "asc" ? "↑" : "↓"}</span>
                      )}
                    </div>
                  </TableHead>
                  <TableHead>Paid</TableHead>
                  <TableHead>Pending</TableHead>
                  <TableHead className="cursor-pointer" onClick={() => toggleSort("status")}>
                    <div className="flex items-center">
                      Status
                      {sortBy === "status" && (
                        <span className="ml-1">{sortOrder === "asc" ? "↑" : "↓"}</span>
                      )}
                    </div>
                  </TableHead>
                  <TableHead>Access</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedTenants.map((tenant) => {
                  const isAccessDeactivated = tenant.accessStatus === "deactivated" || 
                                         (tenant.accessStatus !== "active" && shouldDeactivateTenant(tenant));
                  
                  return (
                    <TableRow key={tenant.tenantId}>
                      <TableCell className="font-medium">{tenant.name}</TableCell>
                      <TableCell>{tenant.room}</TableCell>
                      <TableCell>{tenant.floor || "N/A"}</TableCell>
                      <TableCell>₹{tenant.rentAmount.toLocaleString('en-IN')}</TableCell>
                      <TableCell>{tenant.dueDate}</TableCell>
                      <TableCell>₹{(tenant.paidAmount || 0).toLocaleString('en-IN')}</TableCell>
                      <TableCell>₹{tenant.pendingAmount.toLocaleString('en-IN')}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(tenant.status)} className={
                          tenant.status === "Paid" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""
                        }>
                          {tenant.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {isAccessDeactivated ? (
                          <Badge variant="destructive" className="flex items-center gap-1">
                            <LockIcon className="h-3 w-3" />
                            Locked
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="flex items-center gap-1 bg-green-500/10 text-green-500 border-green-500/20">
                            <UnlockIcon className="h-3 w-3" />
                            Active
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-1">
                          {tenant.status !== "Paid" && (
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => onRecordPayment(tenant)}
                              title="Record Payment"
                            >
                              <IndianRupee className="h-4 w-4" />
                            </Button>
                          )}
                          
                          {(tenant.status === "Pending" || tenant.status === "Overdue" || tenant.status === "Partially Paid") && (
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => handleSendReminder(tenant)}
                              title="Send Payment Reminder"
                            >
                              <Clock className="h-4 w-4" />
                            </Button>
                          )}
                          
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => onViewPaymentHistory(tenant)}
                            title="View Payment History"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleViewAccessDetails(tenant)}
                            title="Manage Access"
                          >
                            {isAccessDeactivated ? (
                              <LockIcon className="h-4 w-4 text-destructive" />
                            ) : (
                              <UnlockIcon className="h-4 w-4 text-green-500" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-12 border rounded-md">
            <AlertTriangle className="mx-auto h-12 w-12 text-amber-500 mb-4" />
            <h3 className="text-lg font-medium mb-1">No tenants found</h3>
            <p className="text-muted-foreground mb-4">No tenants match your current filter criteria.</p>
          </div>
        )}
      </CardContent>
      
      {/* Access Details Dialog */}
      <Dialog open={showAccessDetails} onOpenChange={setShowAccessDetails}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tenant Access Management</DialogTitle>
            <DialogDescription>
              {selectedTenant ? `Manage building access for ${selectedTenant.name}` : 'Loading...'}
            </DialogDescription>
          </DialogHeader>
          
          {selectedTenant && (
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-lg">{selectedTenant.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedTenant.room}, Floor {selectedTenant.floor || 'N/A'}</div>
                </div>
                <Badge variant={getStatusBadgeVariant(selectedTenant.status)} className={
                  selectedTenant.status === "Paid" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""
                }>
                  {selectedTenant.status}
                </Badge>
              </div>
              
              <div className="border-t border-b py-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rent Amount:</span>
                  <span className="font-medium">₹{selectedTenant.rentAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Paid Amount:</span>
                  <span className="font-medium">₹{(selectedTenant.paidAmount || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pending Amount:</span>
                  <span className={cn("font-medium", selectedTenant.pendingAmount > 0 && "text-red-500")}>
                    ₹{selectedTenant.pendingAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Due Date:</span>
                  <span className="font-medium">{selectedTenant.dueDate}</span>
                </div>
              </div>
              
              <TenantAccessStatus 
                status={selectedTenant.accessStatus} 
                size="sm"
              />
              
              <div className="text-xs text-muted-foreground mt-4">
                <p>Note: Auto-deactivation occurs 7 days after the payment due date if payment is not received.</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
