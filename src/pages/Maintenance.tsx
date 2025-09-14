
import { useState } from "react";
import { Clock, Plus, Wrench, MoreVertical, CircleCheck, CalendarClock, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { AddRequestForm, MaintenanceRequest } from "@/components/maintenance/AddRequestForm";
import { MobileMaintenanceCard } from "@/components/maintenance/MobileMaintenanceCard";

const staffMembers = [
  { id: "staff1", name: "Ramesh Kumar", role: "Plumber" },
  { id: "staff2", name: "Suresh Singh", role: "Electrician" },
  { id: "staff3", name: "Pradeep Sharma", role: "HVAC Technician" },
  { id: "staff4", name: "Anil Verma", role: "Carpenter" },
  { id: "staff5", name: "Manoj Gupta", role: "General Maintenance" },
  { id: "staff6", name: "City Pest Control Services", role: "Pest Control" }
];

const initialMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: 1,
    title: "Water leakage in bathroom",
    description: "Water is leaking from the bathroom ceiling, possibly from the unit above.",
    type: "Plumbing",
    property: "Harmony PG",
    unit: "Room 103",
    status: "In Progress",
    priority: "High",
    date: "01 Apr 2025",
    assignedTo: "staff1",
  },
  {
    id: 2,
    title: "Electrical socket not working",
    description: "The socket near the kitchen counter has stopped working.",
    type: "Electrical",
    property: "Harmony PG",
    unit: "Flat 203",
    status: "Pending",
    priority: "Medium",
    date: "31 Mar 2025",
    assignedTo: null,
  },
  {
    id: 3,
    title: "AC not cooling properly",
    description: "The AC in the master bedroom is not cooling properly. Might need servicing.",
    type: "HVAC",
    property: "Harmony PG",
    unit: "Room 305",
    status: "Completed",
    priority: "Medium",
    date: "29 Mar 2025",
    assignedTo: "staff3",
  },
  {
    id: 4,
    title: "Door lock jammed",
    description: "The main door lock is not working properly and is difficult to open.",
    type: "Carpentry",
    property: "Harmony PG",
    unit: "Flat 404",
    status: "Pending",
    priority: "Medium",
    date: "30 Mar 2025",
    assignedTo: null,
  },
  {
    id: 5,
    title: "Pest control needed",
    description: "Spotted a few cockroaches in the kitchen area.",
    type: "Pest Control",
    property: "Harmony PG",
    unit: "Common Area",
    status: "Scheduled",
    priority: "Low",
    date: "02 Apr 2025",
    assignedTo: "staff6",
  },
];

export default function Maintenance() {
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>(initialMaintenanceRequests);
  const [isAddRequestOpen, setIsAddRequestOpen] = useState(false);
  const [isUpdateRequestOpen, setIsUpdateRequestOpen] = useState(false);
  const [isAssignRequestOpen, setIsAssignRequestOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [activeTab, setActiveTab] = useState("all");
  const isMobile = useIsMobile();
  const { toast } = useToast();

  const handleAddRequest = (formData: any) => {
    const newRequest: MaintenanceRequest = {
      id: Math.max(0, ...maintenanceRequests.map(r => r.id)) + 1,
      title: formData.title,
      description: formData.description,
      type: formData.type,
      property: "Harmony PG",
      unit: formData.unit,
      status: "Pending",
      priority: formData.priority as "Low" | "Medium" | "High",
      date: new Intl.DateTimeFormat('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).format(formData.reportedDate),
      assignedTo: formData.assignedTo || null,
    };

    setMaintenanceRequests([newRequest, ...maintenanceRequests]);
    setIsAddRequestOpen(false);
    toast({
      title: "Request Added",
      description: "Your maintenance request has been added successfully.",
    });
  };

  const handleUpdateStatus = (id: number, status: "Pending" | "In Progress" | "Scheduled" | "Completed") => {
    setMaintenanceRequests(prev => 
      prev.map(request => 
        request.id === id ? { ...request, status } : request
      )
    );
    
    toast({
      title: "Status Updated",
      description: `Request has been marked as ${status}.`,
    });
    
    setIsUpdateRequestOpen(false);
  };

  const handleAssignStaff = (id: number, staffId: string | null) => {
    setMaintenanceRequests(prev => 
      prev.map(request => 
        request.id === id ? { ...request, assignedTo: staffId } : request
      )
    );
    
    const staffName = staffId ? staffMembers.find(s => s.id === staffId)?.name : "No one";
    
    toast({
      title: "Staff Assigned",
      description: `Request has been assigned to ${staffName}.`,
    });
    
    setIsAssignRequestOpen(false);
  };

  const getStaffName = (staffId: string | null) => {
    if (!staffId) return null;
    return staffMembers.find(s => s.id === staffId)?.name || null;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`font-bold tracking-tight ${isMobile ? "text-xl" : "text-3xl"}`}>Maintenance</h1>
          {!isMobile && (
            <p className="text-muted-foreground">
              Track and manage maintenance requests.
            </p>
          )}
        </div>
        <Button onClick={() => setIsAddRequestOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          {isMobile ? "Add" : "Add Request"}
        </Button>
      </div>
      
      <Tabs defaultValue="all" onValueChange={setActiveTab} className={isMobile ? "mt-2" : ""}>
        <TabsList className={isMobile ? "w-full grid grid-cols-4" : ""}>
          <TabsTrigger value="all" className={isMobile ? "text-xs py-1.5" : ""}>All</TabsTrigger>
          <TabsTrigger value="pending" className={isMobile ? "text-xs py-1.5" : ""}>Pending</TabsTrigger>
          <TabsTrigger value="in-progress" className={isMobile ? "text-xs py-1.5" : ""}>In Progress</TabsTrigger>
          <TabsTrigger value="completed" className={isMobile ? "text-xs py-1.5" : ""}>Completed</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className={isMobile ? "mt-4" : "mt-6"}>
          <div className={`grid gap-4 ${isMobile ? "" : ""}`}>
            {maintenanceRequests.map((request) => (
              isMobile ? (
                <MobileMaintenanceCard
                  key={request.id}
                  request={request}
                  onUpdate={(status) => handleUpdateStatus(request.id, status)}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              ) : (
                <MaintenanceCard 
                  key={request.id} 
                  request={request} 
                  onUpdate={(status) => {
                    setSelectedRequest(request);
                    handleUpdateStatus(request.id, status);
                  }}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              )
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="pending" className={isMobile ? "mt-4" : "mt-6"}>
          <div className="grid gap-4">
            {maintenanceRequests.filter(r => r.status === "Pending").map((request) => (
              isMobile ? (
                <MobileMaintenanceCard
                  key={request.id}
                  request={request}
                  onUpdate={(status) => handleUpdateStatus(request.id, status)}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              ) : (
                <MaintenanceCard 
                  key={request.id} 
                  request={request} 
                  onUpdate={(status) => {
                    setSelectedRequest(request);
                    handleUpdateStatus(request.id, status);
                  }}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              )
            ))}
            {maintenanceRequests.filter(r => r.status === "Pending").length === 0 && (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No pending requests found.</p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="in-progress" className={isMobile ? "mt-4" : "mt-6"}>
          <div className="grid gap-4">
            {maintenanceRequests.filter(r => r.status === "In Progress" || r.status === "Scheduled").map((request) => (
              isMobile ? (
                <MobileMaintenanceCard
                  key={request.id}
                  request={request}
                  onUpdate={(status) => handleUpdateStatus(request.id, status)}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              ) : (
                <MaintenanceCard 
                  key={request.id} 
                  request={request} 
                  onUpdate={(status) => {
                    setSelectedRequest(request);
                    handleUpdateStatus(request.id, status);
                  }}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              )
            ))}
            {maintenanceRequests.filter(r => r.status === "In Progress" || r.status === "Scheduled").length === 0 && (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No in-progress requests found.</p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="completed" className={isMobile ? "mt-4" : "mt-6"}>
          <div className="grid gap-4">
            {maintenanceRequests.filter(r => r.status === "Completed").map((request) => (
              isMobile ? (
                <MobileMaintenanceCard
                  key={request.id}
                  request={request}
                  onUpdate={(status) => handleUpdateStatus(request.id, status)}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              ) : (
                <MaintenanceCard 
                  key={request.id} 
                  request={request} 
                  onUpdate={(status) => {
                    setSelectedRequest(request);
                    handleUpdateStatus(request.id, status);
                  }}
                  onAssign={() => {
                    setSelectedRequest(request);
                    setIsAssignRequestOpen(true);
                  }}
                  staffName={getStaffName(request.assignedTo)}
                />
              )
            ))}
            {maintenanceRequests.filter(r => r.status === "Completed").length === 0 && (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No completed requests found.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Add Request Dialog/Drawer */}
      {isMobile ? (
        <Drawer open={isAddRequestOpen} onOpenChange={setIsAddRequestOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Add Maintenance Request</DrawerTitle>
            </DrawerHeader>
            <div className="px-4 overflow-y-auto max-h-[70vh]">
              <AddRequestForm 
                onSubmit={handleAddRequest} 
                staffMembers={staffMembers}
              />
            </div>
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={isAddRequestOpen} onOpenChange={setIsAddRequestOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add Maintenance Request</DialogTitle>
            </DialogHeader>
            <AddRequestForm 
              onSubmit={handleAddRequest} 
              staffMembers={staffMembers}
            />
          </DialogContent>
        </Dialog>
      )}
      
      {/* Assign Staff Dialog/Drawer */}
      {isMobile ? (
        <Drawer open={isAssignRequestOpen} onOpenChange={setIsAssignRequestOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Assign Staff Member</DrawerTitle>
            </DrawerHeader>
            <div className="px-4 overflow-y-auto max-h-[70vh]">
              {selectedRequest && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium">Request: {selectedRequest.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{selectedRequest.type} issue in {selectedRequest.unit}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-medium">Select Staff Member:</h4>
                    <div className="grid gap-2">
                      {staffMembers.map((staff) => (
                        <Button
                          key={staff.id}
                          variant={selectedRequest.assignedTo === staff.id ? "default" : "outline"}
                          className="w-full justify-start h-auto py-3"
                          onClick={() => handleAssignStaff(selectedRequest.id, staff.id)}
                        >
                          <div className="flex justify-between w-full">
                            <div className="text-left">
                              <p>{staff.name}</p>
                              <p className="text-xs text-muted-foreground">{staff.role}</p>
                            </div>
                            {selectedRequest.assignedTo === staff.id && (
                              <CircleCheck className="h-5 w-5" />
                            )}
                          </div>
                        </Button>
                      ))}
                      
                      <Button
                        variant={selectedRequest.assignedTo === null ? "default" : "outline"}
                        className="w-full justify-start h-auto py-3"
                        onClick={() => handleAssignStaff(selectedRequest.id, null)}
                      >
                        <div className="flex justify-between w-full">
                          <div className="text-left">
                            <p>Unassigned</p>
                            <p className="text-xs text-muted-foreground">Remove current assignment</p>
                          </div>
                          {selectedRequest.assignedTo === null && (
                            <CircleCheck className="h-5 w-5" />
                          )}
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={isAssignRequestOpen} onOpenChange={setIsAssignRequestOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign Staff Member</DialogTitle>
            </DialogHeader>
            {selectedRequest && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium">Request: {selectedRequest.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{selectedRequest.type} issue in {selectedRequest.unit}</p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Select Staff Member:</h4>
                  <div className="grid gap-2">
                    {staffMembers.map((staff) => (
                      <Button
                        key={staff.id}
                        variant={selectedRequest.assignedTo === staff.id ? "default" : "outline"}
                        className="w-full justify-start h-auto py-3"
                        onClick={() => handleAssignStaff(selectedRequest.id, staff.id)}
                      >
                        <div className="flex justify-between w-full">
                          <div className="text-left">
                            <p>{staff.name}</p>
                            <p className="text-xs text-muted-foreground">{staff.role}</p>
                          </div>
                          {selectedRequest.assignedTo === staff.id && (
                            <CircleCheck className="h-5 w-5" />
                          )}
                        </div>
                      </Button>
                    ))}
                    
                    <Button
                      variant={selectedRequest.assignedTo === null ? "default" : "outline"}
                      className="w-full justify-start h-auto py-3"
                      onClick={() => handleAssignStaff(selectedRequest.id, null)}
                    >
                      <div className="flex justify-between w-full">
                        <div className="text-left">
                          <p>Unassigned</p>
                          <p className="text-xs text-muted-foreground">Remove current assignment</p>
                        </div>
                        {selectedRequest.assignedTo === null && (
                          <CircleCheck className="h-5 w-5" />
                        )}
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

interface MaintenanceCardProps {
  request: MaintenanceRequest;
  onUpdate: (status: "Pending" | "In Progress" | "Scheduled" | "Completed") => void;
  onAssign: () => void;
  staffName: string | null;
}

function MaintenanceCard({ request, onUpdate, onAssign, staffName }: MaintenanceCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="md:col-span-2 p-6">
            <div className="flex items-start">
              <div className="mr-4 p-3 rounded-full bg-secondary/10 mt-1">
                <Wrench className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-medium text-lg">{request.title}</h3>
                <Badge variant="outline" className="mt-1 mb-2">{request.type}</Badge>
                <p className="text-sm text-muted-foreground">{request.description}</p>
                <div className="mt-2 text-sm">
                  <p><span className="text-muted-foreground">Property:</span> {request.property}</p>
                  <p><span className="text-muted-foreground">Unit:</span> {request.unit}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t md:border-t-0 md:border-l border-border p-6">
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge 
                variant={
                  request.status === "Completed" ? "outline" : 
                  request.status === "In Progress" || request.status === "Scheduled" ? "secondary" : "default"
                }
                className={
                  request.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""
                }
              >
                {request.status}
              </Badge>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">Priority</p>
              <span className={
                request.priority === "High" ? "text-red-500" : 
                request.priority === "Medium" ? "text-orange-500" : "text-green-500"
              }>
                {request.priority}
              </span>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">Reported On</p>
              <p className="font-medium">{request.date}</p>
            </div>
          </div>
          
          <div className="border-t md:border-t-0 md:border-l border-border p-6 flex flex-col justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Assigned To</p>
              {staffName ? (
                <p className="font-medium">{staffName}</p>
              ) : (
                <p className="text-muted-foreground">Not assigned</p>
              )}
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-2 w-full" 
                onClick={onAssign}
              >
                <UserPlus className="w-4 h-4 mr-1" />
                {staffName ? "Reassign" : "Assign"}
              </Button>
            </div>
            
            <div className="flex justify-between items-center mt-4">
              {request.status !== "Completed" ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="w-full">
                      <Clock className="w-4 h-4 mr-1" />
                      Update Status
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => onUpdate("Pending")}>
                      Mark as Pending
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onUpdate("In Progress")}>
                      Mark as In Progress
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onUpdate("Scheduled")}>
                      Mark as Scheduled
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onUpdate("Completed")}>
                      Mark as Completed
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button variant="outline" size="sm" className="w-full text-green-500" disabled>
                  <CircleCheck className="w-4 h-4 mr-1" />
                  Completed
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
