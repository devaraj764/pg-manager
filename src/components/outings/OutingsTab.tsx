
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
import { Outing } from "@/types/outingLeave";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import OutingForm, { OutingFormData } from "./OutingForm";
import OutingList from "./OutingList";
import { useIsMobile } from "@/hooks/use-mobile";

interface OutingsTabProps {
  outings: Outing[];
  onCheckIn: (outingId: number) => void;
  onAddOuting: (newOuting: Omit<Outing, "id">) => void;
  filterLabel?: string;
}

export default function OutingsTab({ outings, onCheckIn, onAddOuting, filterLabel = "Outings Log" }: OutingsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const isMobile = useIsMobile();

  const filteredOutings = outings.filter(outing => 
    outing.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    outing.purpose.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedOutings = [...filteredOutings].sort((a, b) => {
    // Sort by status (out first, then pending, then in)
    if (a.status === "out" && b.status !== "out") return -1;
    if (a.status !== "out" && b.status === "out") return 1;
    if (a.status === "pending" && b.status === "in") return -1;
    if (a.status === "in" && b.status === "pending") return 1;
    
    // If status is the same, sort by checkout time (newest first)
    return new Date(b.checkOutTime).getTime() - new Date(a.checkOutTime).getTime();
  });

  // Separate currently out tenants for stats
  const currentlyOut = sortedOutings.filter(outing => outing.status === "out");
  const lateReturns = currentlyOut.filter(outing => 
    new Date(outing.expectedReturnTime) < new Date()
  );

  const handleFormSubmit = (data: OutingFormData) => {
    // Process the form data and pass it to onAddOuting
    // Here we would convert the form data to match the Outing type
    const newOuting: Omit<Outing, "id"> = {
      tenantId: data.tenantId || 0,
      tenantName: data.tenantName || "Unknown",
      checkOutTime: data.date ? `${data.date.toISOString().split('T')[0]} ${data.expectedReturnTime}:00` : new Date().toISOString(),
      expectedReturnTime: data.date ? `${data.date.toISOString().split('T')[0]} ${data.expectedReturnTime}:00` : new Date().toISOString(),
      checkInTime: data.actualReturnTime ? `${data.date?.toISOString().split('T')[0]} ${data.actualReturnTime}:00` : "",
      status: data.actualReturnTime ? "in" : "out",
      purpose: data.purpose
    };
    
    onAddOuting(newOuting);
    setIsAddDialogOpen(false);
  };

  return (
    <>
      <div className={`${isMobile ? "flex flex-col gap-3" : "flex flex-col sm:flex-row gap-4 justify-between"}`}>
        <div className={`relative ${isMobile ? "w-full" : "flex-1 max-w-md"}`}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search outings..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className={isMobile ? "flex-1" : ""}>
          <Plus className="w-4 h-4 mr-2" />
          New Outing
        </Button>
      </div>

      {/* Stats cards */}
      <div className={`grid ${isMobile ? "grid-cols-2 gap-2 my-3" : "grid-cols-1 md:grid-cols-3 gap-4 mb-6"}`}>
        <Card className={isMobile ? "p-0" : ""}>
          <CardHeader className={`${isMobile ? "p-3" : "pb-2"}`}>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total</CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? "pt-0 px-3 pb-3" : ""}>
            <div className="text-2xl font-bold">{outings.length}</div>
            {!isMobile && <p className="text-xs text-muted-foreground">Filtered outings</p>}
          </CardContent>
        </Card>
        
        <Card className={isMobile ? "p-0" : ""}>
          <CardHeader className={`${isMobile ? "p-3" : "pb-2"}`}>
            <CardTitle className="text-sm font-medium text-muted-foreground">Out</CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? "pt-0 px-3 pb-3" : ""}>
            <div className="text-2xl font-bold">{currentlyOut.length}</div>
            {!isMobile && <p className="text-xs text-muted-foreground">Tenants outside PG</p>}
          </CardContent>
        </Card>
        
        <Card className={isMobile ? "p-0" : ""}>
          <CardHeader className={`${isMobile ? "p-3" : "pb-2"}`}>
            <CardTitle className="text-sm font-medium text-muted-foreground">Late</CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? "pt-0 px-3 pb-3" : ""}>
            <div className="text-2xl font-bold">{lateReturns.length}</div>
            {!isMobile && <p className="text-xs text-muted-foreground">Past expected return time</p>}
          </CardContent>
        </Card>
      </div>

      {/* Main Outings List */}
      <Card>
        <CardHeader className={isMobile ? "py-3 px-4" : ""}>
          <CardTitle className="text-base">{filterLabel}</CardTitle>
          {!isMobile && (
            <CardDescription>
              {sortedOutings.length === 0 
                ? "No outings match the current filters" 
                : "Record of tenant entries and exits"}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="px-0 py-0">
          <OutingList outings={sortedOutings} onCheckIn={onCheckIn} />
        </CardContent>
      </Card>
      
      {/* Add Outing Dialog */}
      {isMobile ? (
        <Drawer open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Record New Outing</DrawerTitle>
            </DrawerHeader>
            <div className="px-4 overflow-y-auto max-h-[70vh]">
              <OutingForm 
                onSubmit={handleFormSubmit}
              />
            </div>
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Record New Outing</DialogTitle>
              <DialogDescription>Record when a tenant is leaving the PG</DialogDescription>
            </DialogHeader>
            <OutingForm 
              onSubmit={handleFormSubmit}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
