// Fix the type error with the status property
// It should be "pending" | "approved" | "rejected" instead of string

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leave } from "@/types/outingLeave";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import LeaveForm, { LeaveFormData } from "./LeaveForm";
import LeaveList from "./LeaveList";
import { useIsMobile } from "@/hooks/use-mobile";

interface LeavesTabProps {
  leaves: Leave[];
  onAddLeave: (newLeave: Omit<Leave, "id">) => void;
  filterLabel?: string;
}

export default function LeavesTab({ leaves, onAddLeave, filterLabel = "Leave Requests" }: LeavesTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const isMobile = useIsMobile();

  const filteredLeaves = leaves.filter(leave => 
    leave.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    leave.reason.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedLeaves = [...filteredLeaves].sort((a, b) => {
    // Sort by status (pending first, then approved, then rejected)
    if (a.status === "pending" && b.status !== "pending") return -1;
    if (a.status !== "pending" && b.status === "pending") return 1;
    if (a.status === "approved" && b.status === "rejected") return -1;
    if (a.status === "rejected" && b.status === "approved") return 1;
    
    // If status is the same, sort by fromDate (newest first)
    return new Date(b.fromDate).getTime() - new Date(a.fromDate).getTime();
  });

  const handleFormSubmit = (data: LeaveFormData) => {
    // Process the form data and pass it to onAddLeave
    // Here we would convert the form data to match the Leave type
    const newLeave: Omit<Leave, "id"> = {
      tenantId: data.tenantId || 0,
      tenantName: data.tenantName || "Unknown",
      fromDate: data.startDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
      toDate: data.endDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
      status: data.approvalStatus as "pending" | "approved" | "rejected",
      type: data.leaveType,
      reason: data.reason
    };
    
    onAddLeave(newLeave);
    setIsAddDialogOpen(false);
  };

  return (
    <>
      <div className={`${isMobile ? "flex flex-col gap-3" : "flex flex-col sm:flex-row gap-4 justify-between"}`}>
        <div className={`relative ${isMobile ? "w-full" : "flex-1 max-w-md"}`}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search leaves..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className={isMobile ? "flex-1" : ""}>
          <Plus className="w-4 h-4 mr-2" />
          Request Leave
        </Button>
      </div>

      {/* Main Leaves List */}
      <Card>
        <CardHeader className={isMobile ? "py-3 px-4" : ""}>
          <CardTitle className="text-base">{filterLabel}</CardTitle>
          {!isMobile && (
            <CardDescription>
              {sortedLeaves.length === 0 
                ? "No leave requests match the current filters" 
                : "Record of tenant leave requests"}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="px-0 py-0">
          <LeaveList leaves={sortedLeaves} />
        </CardContent>
      </Card>
      
      {/* Add Leave Dialog */}
      {isMobile ? (
        <Drawer open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Request New Leave</DrawerTitle>
            </DrawerHeader>
            <div className="px-4 overflow-y-auto max-h-[70vh]">
              <LeaveForm 
                onSubmit={handleFormSubmit}
              />
            </div>
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Request New Leave</DialogTitle>
              <DialogDescription>Request a leave from the PG</DialogDescription>
            </DialogHeader>
            <LeaveForm 
              onSubmit={handleFormSubmit}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
