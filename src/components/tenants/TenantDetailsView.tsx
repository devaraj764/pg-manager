import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MessageSquare, UserPlus, FileText, Home, CreditCard, 
  Phone, Mail, Briefcase, Clock, User, Utensils, 
  DoorOpen, CalendarClock, FileEditIcon, Edit, ChevronRight, ArrowLeft, MoreVertical,
  Check, Calendar as CalendarIcon
} from "lucide-react";
import { useState } from "react";
import { MessManagement } from "@/components/mess/MessManagement";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import OutingForm, { OutingFormData } from "@/components/outings/OutingForm";
import LeaveForm, { LeaveFormData } from "@/components/outings/LeaveForm";
import { Outing, Leave } from "@/types/outingLeave";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow 
} from "@/components/ui/table";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { RecordTenantPaymentForm } from "@/components/finances/RecordTenantPaymentForm";

type MessPlan = "one-meal" | "two-meal" | "three-meal" | "none";

type TenantProps = {
  id: number;
  name: string;
  email: string;
  phone: string;
  property: string;
  unit: string;
  moveInDate: string;
  status: string;
  rentStatus: string;
  image: string;
  age: number;
  occupation: string;
  emergencyContact: string;
  documents: string[];
  rentAmount: number;
  securityDeposit: number;
  lastPaymentDate: string;
  notes: string;
  messDetails?: {
    plan: MessPlan;
    cardId?: string;
    validity?: string;
    lastAccess?: string;
    mealHistory?: Array<{date: string, meal: string, attended: boolean}>;
  };
};

export default function TenantDetailsView({ tenant }: { tenant: TenantProps }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [isOutingDialogOpen, setIsOutingDialogOpen] = useState(false);
  const [isLeaveDialogOpen, setIsLeaveDialogOpen] = useState(false);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const { toast } = useToast();
  const isMobile = useIsMobile();
  
  // Sample data for tenant's outings and leaves
  const [tenantOutings, setTenantOutings] = useState<Outing[]>([
    {
      id: 101,
      tenantId: tenant.id,
      tenantName: tenant.name,
      checkOutTime: "2025-04-01 08:15:00",
      checkInTime: "2025-04-01 19:45:00",
      expectedReturnTime: "2025-04-01 20:00:00",
      status: "in",
      purpose: "College classes"
    },
    {
      id: 102,
      tenantId: tenant.id,
      tenantName: tenant.name,
      checkOutTime: "2025-03-28 17:30:00",
      checkInTime: "2025-03-28 22:15:00",
      expectedReturnTime: "2025-03-28 23:00:00",
      status: "in",
      purpose: "Movie with friends"
    }
  ]);
  
  const [tenantLeaves, setTenantLeaves] = useState<Leave[]>([
    {
      id: 101,
      tenantId: tenant.id,
      tenantName: tenant.name,
      fromDate: "2025-05-10",
      toDate: "2025-05-15",
      status: "pending",
      type: "personal",
      reason: "Family function in hometown"
    }
  ]);

  // Create a tenant fee object for the payment form
  const tenantFee = {
    tenantId: tenant.id,
    name: tenant.name,
    room: tenant.unit,
    pendingAmount: tenant.rentAmount,
    rentAmount: tenant.rentAmount,
    dueDate: "5th of month",
    status: tenant.rentStatus === "Paid" ? "Paid" : 
           tenant.rentStatus === "Pending" ? "Pending" : 
           tenant.rentStatus === "Partially Paid" ? "Partially Paid" : "Overdue"
  };

  const handleAddOuting = (data: OutingFormData) => {
    const id = Math.max(0, ...tenantOutings.map(o => o.id)) + 1;
    const newOuting: Outing = {
      id,
      tenantId: tenant.id,
      tenantName: tenant.name,
      checkOutTime: data.date ? `${data.date.toISOString().split('T')[0]} ${data.expectedReturnTime}:00` : new Date().toISOString(),
      expectedReturnTime: data.date ? `${data.date.toISOString().split('T')[0]} ${data.expectedReturnTime}:00` : new Date().toISOString(),
      checkInTime: data.actualReturnTime ? `${data.date?.toISOString().split('T')[0]} ${data.actualReturnTime}:00` : "",
      status: data.actualReturnTime ? "in" : "out",
      purpose: data.purpose
    };
    
    setTenantOutings([...tenantOutings, newOuting]);
    setIsOutingDialogOpen(false);
    toast({
      title: "Outing recorded",
      description: "Your outing has been successfully recorded",
    });
  };

  const handleAddLeave = (data: LeaveFormData) => {
    const id = Math.max(0, ...tenantLeaves.map(l => l.id)) + 1;
    const newLeave: Leave = {
      id,
      tenantId: tenant.id,
      tenantName: tenant.name,
      fromDate: data.startDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
      toDate: data.endDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
      status: data.approvalStatus as "pending" | "approved" | "rejected",
      type: data.leaveType,
      reason: data.reason
    };
    
    setTenantLeaves([...tenantLeaves, newLeave]);
    setIsLeaveDialogOpen(false);
    toast({
      title: "Leave requested",
      description: "Your leave request has been submitted for approval",
    });
  };

  const handlePayment = (tenantId: number, values: any) => {
    console.log("Payment recorded for tenant:", tenantId, values);
    setIsPaymentDialogOpen(false);
    toast({
      title: "Payment recorded",
      description: `Payment of ₹${values.amount} has been recorded for ${tenant.name}`,
    });
  };

  const formatDateTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };
  
  
  if (isMobile) {
    return (
      <div className="pb-20">
        {/* Mobile Header with tenant basic info */}
        <div className="bg-background sticky top-0 z-10 border-b pb-4 pt-2 px-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Avatar className="h-14 w-14 border-2 border-primary/10">
              <AvatarFallback className="bg-primary/10 text-primary text-lg">
                {tenant.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold truncate">{tenant.name}</h2>
              <div className="flex items-center gap-1.5 mt-1">
                <Badge variant={tenant.status === "Active" ? "default" : "secondary"} className="h-5 text-[10px]">
                  {tenant.status}
                </Badge>
                <Badge variant="outline" className={`h-5 text-[10px] ${
                  tenant.rentStatus === "Paid" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                  tenant.rentStatus === "Pending" ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                  "bg-gray-500/10 text-gray-500 border-gray-500/20"
                }`}>
                  {tenant.rentStatus}
                </Badge>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="gap-2">
                  <Phone className="h-4 w-4" /> Call
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2">
                  <MessageSquare className="h-4 w-4" /> Message
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2">
                  <Edit className="h-4 w-4" /> Edit Profile
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Tabs Navigation - Horizontal scrollable */}
        <div className="border-b bg-background/95 backdrop-blur-sm sticky top-[72px] z-10">
          <div className="flex overflow-x-auto py-2 px-2 gap-1 no-scrollbar">
            {["overview", "financial", "documents", "mess", "outings", "notes"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                  activeTab === tab 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted/50 text-muted-foreground"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        {/* Tab Content */}
        <div className="p-4">
          
          {activeTab === "overview" && (
            <div className="space-y-5">
              {/* Contact Cards */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-auto py-2 flex flex-col items-center justify-center gap-1 bg-muted/30"
                  onClick={() => window.location.href = `tel:${tenant.phone}`}
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-xs font-normal">Call</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-auto py-2 flex flex-col items-center justify-center gap-1 bg-muted/30"
                  onClick={() => window.location.href = `mailto:${tenant.email}`}
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-xs font-normal">Email</span>
                </Button>
              </div>
              
              {/* Information Cards */}
              <Card className="overflow-hidden">
                <CardHeader className="py-3 px-4 bg-muted/30">
                  <CardTitle className="text-base">Personal Details</CardTitle>
                </CardHeader>
                <CardContent className="px-4 py-3 space-y-3">
                  <div className="grid grid-cols-3 text-sm border-b pb-2">
                    <span className="text-muted-foreground col-span-1">Age</span>
                    <span className="font-medium col-span-2">{tenant.age} years</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm border-b pb-2">
                    <span className="text-muted-foreground col-span-1">Job</span>
                    <span className="font-medium col-span-2">{tenant.occupation}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm border-b pb-2">
                    <span className="text-muted-foreground col-span-1">Email</span>
                    <span className="font-medium col-span-2 break-all">{tenant.email}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-muted-foreground col-span-1">Phone</span>
                    <span className="font-medium col-span-2">{tenant.phone}</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="overflow-hidden">
                <CardHeader className="py-3 px-4 bg-muted/30">
                  <CardTitle className="text-base">Room Details</CardTitle>
                </CardHeader>
                <CardContent className="px-4 py-3 space-y-3">
                  <div className="grid grid-cols-3 text-sm border-b pb-2">
                    <span className="text-muted-foreground col-span-1">Property</span>
                    <span className="font-medium col-span-2">{tenant.property}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm border-b pb-2">
                    <span className="text-muted-foreground col-span-1">Unit</span>
                    <span className="font-medium col-span-2">{tenant.unit}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm border-b pb-2">
                    <span className="text-muted-foreground col-span-1">Move-in</span>
                    <span className="font-medium col-span-2">{tenant.moveInDate}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-muted-foreground col-span-1">Emergency</span>
                    <span className="font-medium col-span-2">{tenant.emergencyContact}</span>
                  </div>
                </CardContent>
              </Card>
              
              {tenant.notes && (
                <Card className="overflow-hidden">
                  <CardHeader className="py-3 px-4 bg-muted/30">
                    <CardTitle className="text-base">Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 py-3">
                    <p className="text-sm">{tenant.notes}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
          
          {activeTab === "financial" && (
            <div className="space-y-5">
              {/* Financial Summary */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-100 dark:border-green-900/20">
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground">Monthly Rent</p>
                    <p className="text-xl font-bold mt-1">₹{tenant.rentAmount.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">Due on 5th of month</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground">Security Deposit</p>
                    <p className="text-xl font-bold mt-1">₹{tenant.securityDeposit.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">Refundable</p>
                  </CardContent>
                </Card>
              </div>
              
              {/* Payment History */}
              <Card className="overflow-hidden">
                <CardHeader className="py-3 px-4 flex flex-row items-center justify-between bg-muted/30">
                  <CardTitle className="text-base">Recent Payments</CardTitle>
                  <Button variant="outline" size="sm" className="h-7 text-xs">
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="px-0 pt-0">
                  {tenant.lastPaymentDate ? (
                    <div className="divide-y">
                      <div className="flex justify-between items-center py-3 px-4">
                        <div>
                          <p className="text-sm font-medium">{tenant.lastPaymentDate}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">Monthly Rent</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">
                            ₹{tenant.rentAmount.toLocaleString('en-IN')}
                          </p>
                          <Badge variant="outline" className="text-[10px] h-5 mt-1 bg-green-500/10 text-green-500 border-green-500/20">
                            Paid
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground text-sm">
                      No payment records available
                    </div>
                  )}
                </CardContent>
              </Card>
              
              <div className="flex gap-3 mt-6">
                <Button 
                  variant="outline" 
                  className="flex-1 gap-2"
                  onClick={() => setIsPaymentDialogOpen(true)}
                >
                  <Check className="h-4 w-4" />
                  Record Payment
                </Button>
              </div>
            </div>
          )}
          
          
          {activeTab === "documents" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-medium">Documents</h3>
                <Button size="sm">
                  <FileText className="h-3.5 w-3.5 mr-1" /> Upload
                </Button>
              </div>
              
              {tenant.documents.length > 0 ? (
                <div className="space-y-3">
                  {tenant.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                      <div className="flex items-center min-w-0">
                        <FileText className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm truncate">{doc}</span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No documents available
                </div>
              )}
            </div>
          )}
          
          {activeTab === "mess" && (
            <MessManagement tenant={tenant} />
          )}
          
          {activeTab === "outings" && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-medium">Outings & Leaves</h3>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsLeaveDialogOpen(true)}
                  >
                    Apply Leave
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => setIsOutingDialogOpen(true)}
                  >
                    Record Out
                  </Button>
                </div>
              </div>
              
              <Card>
                <CardHeader className="py-3 px-4">
                  <CardTitle className="text-sm">Recent Outings</CardTitle>
                </CardHeader>
                <CardContent className="px-0 py-0">
                  {tenantOutings.length > 0 ? (
                    <div className="divide-y">
                      {tenantOutings.map(outing => (
                        <div key={outing.id} className="p-3">
                          <div className="flex justify-between mb-1">
                            <p className="text-sm font-medium">{outing.purpose}</p>
                            <Badge variant="outline" className={
                              outing.status === "out" 
                                ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 h-5 text-[10px]"
                                : "bg-green-500/10 text-green-500 border-green-500/20 h-5 text-[10px]"
                            }>
                              {outing.status === "out" ? "Out" : "In"}
                            </Badge>
                          </div>
                          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                            <span>Out: {formatDateTime(outing.checkOutTime).split(",")[1]}</span>
                            {outing.checkInTime && (
                              <span>In: {formatDateTime(outing.checkInTime).split(",")[1]}</span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{formatDateTime(outing.checkOutTime).split(",")[0]}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground text-sm">
                      No outing records available
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-3 px-4">
                  <CardTitle className="text-sm">Leave Requests</CardTitle>
                </CardHeader>
                <CardContent className="px-0 py-0">
                  {tenantLeaves.length > 0 ? (
                    <div className="divide-y">
                      {tenantLeaves.map(leave => (
                        <div key={leave.id} className="p-3">
                          <div className="flex justify-between mb-1">
                            <p className="text-xs font-normal">
                              {formatDate(leave.fromDate)} - {formatDate(leave.toDate)}
                            </p>
                            <Badge variant={
                              leave.status === "approved" ? "outline" :
                              leave.status === "pending" ? "secondary" : "outline"
                            } className={
                              leave.status === "approved" 
                                ? "bg-green-500/10 text-green-500 border-green-500/20 h-5 text-[10px]"
                                : leave.status === "pending"
                                ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 h-5 text-[10px]"
                                : "bg-red-500/10 text-red-500 border-red-500/20 h-5 text-[10px]"
                            }>
                              {leave.status === "approved" ? "Approved" : 
                               leave.status === "pending" ? "Pending" : "Rejected"}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium">{leave.reason}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            <Badge variant="secondary" className="text-[10px] h-5">{leave.type}</Badge>
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground text-sm">
                      No leave records available
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
          
          {activeTab === "notes" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-medium">Notes</h3>
                <Button size="sm">
                  <Edit className="h-3.5 w-3.5 mr-1" /> Add Note
                </Button>
              </div>
              
              {tenant.notes ? (
                <div className="p-4 bg-muted/30 rounded-md text-sm">
                  <p>{tenant.notes}</p>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No notes available
                </div>
              )}
            </div>
          )}
        </div>
      
        <Dialog open={isOutingDialogOpen} onOpenChange={setIsOutingDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Record New Outing</DialogTitle>
            </DialogHeader>
            <OutingForm 
              onSubmit={handleAddOuting}
              defaultTenantName={tenant.name}
            />
          </DialogContent>
        </Dialog>

        <Dialog open={isLeaveDialogOpen} onOpenChange={setIsLeaveDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply for Leave</DialogTitle>
            </DialogHeader>
            <LeaveForm 
              onSubmit={handleAddLeave}
              defaultTenantName={tenant.name}
            />
          </DialogContent>
        </Dialog>

        <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Record Payment</DialogTitle>
            </DialogHeader>
            <RecordTenantPaymentForm
              tenant={{
                tenantId: tenant.id,
                name: tenant.name,
                room: tenant.unit,
                pendingAmount: tenant.rentAmount,
                rentAmount: tenant.rentAmount,
                dueDate: "5th of month",
                status: tenant.rentStatus === "Paid" ? "Paid" : 
                        tenant.rentStatus === "Pending" ? "Pending" : 
                        tenant.rentStatus === "Partially Paid" ? "Partially Paid" : "Overdue"
              }}
              onSubmit={handlePayment}
              onCancel={() => setIsPaymentDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    );
  }
  
  // Desktop layout
  return (
    <div>
      {/* Sticky tabs navigation */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b">
        <div className="flex overflow-x-auto p-2 space-x-1 no-scrollbar">
          {["overview", "financial", "documents", "mess", "outings", "notes"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium rounded-md whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row">
        {/* Tenant profile sidebar - visible on all tabs */}
        <div className="w-full lg:w-1/4 p-6 border-b lg:border-b-0 lg:border-r bg-muted/30">
          <div className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                {tenant.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            
            <h2 className="text-xl font-bold">{tenant.name}</h2>
            <p className="text-muted-foreground">{tenant.occupation}</p>
            
            <div className="flex gap-2 mt-3">
              <Badge variant={tenant.status === "Active" ? "default" : "secondary"}>
                {tenant.status}
              </Badge>
              <Badge variant="outline" className={
                tenant.rentStatus === "Paid" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                tenant.rentStatus === "Pending" ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                "bg-gray-500/10 text-gray-500 border-gray-500/20"
              }>
                {tenant.rentStatus}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-2 w-full mt-6">
              <Button variant="outline" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Call
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Message
              </Button>
            </div>
            
            <div className="w-full mt-6 space-y-3">
              <div className="flex items-center gap-3 text-left">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="truncate">{tenant.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-left">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p>{tenant.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-left">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Home className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Unit</p>
                  <p>{tenant.unit} <span className="text-xs text-muted-foreground">{tenant.property}</span></p>
                </div>
              </div>
            </div>
            
            <Button variant="default" className="mt-6 w-full">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>
        
        {/* Main content area */}
        <div className="w-full lg:w-3/4 p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Age</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{tenant.age} years</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Move In Date</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{tenant.moveInDate}</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Emergency Contact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl font-medium">{tenant.emergencyContact}</div>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Additional Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-medium mb-2">Personal Details</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Occupation:</span>
                          <span className="font-medium">{tenant.occupation}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Age:</span>
                          <span className="font-medium">{tenant.age} years</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-2">Tenancy Details</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Property:</span>
                          <span className="font-medium">{tenant.property}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Unit:</span>
                          <span className="font-medium">{tenant.unit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Move In Date:</span>
                          <span className="font-medium">{tenant.moveInDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {tenant.notes && (
                <Card>
                  <CardHeader>
                    <CardTitle>Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{tenant.notes}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
          
          {activeTab === "financial" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-100 dark:border-green-900/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Rent</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{tenant.rentAmount.toLocaleString('en-IN')}</div>
                    <p className="text-xs text-muted-foreground mt-1">Due on 5th of each month</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Security Deposit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{tenant.securityDeposit.toLocaleString('en-IN')}</div>
                    <p className="text-xs text-muted-foreground mt-1">Refundable</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Last Payment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl font-medium">{tenant.lastPaymentDate || "No payment yet"}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className={
                        tenant.rentStatus === "Paid" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                        tenant.rentStatus === "Pending" ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                        "bg-gray-500/10 text-gray-500 border-gray-500/20"
                      }>
                        {tenant.rentStatus}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Payment History</CardTitle>
                    <CardDescription>Record of past payments</CardDescription>
                  </div>
                  <Button 
                    variant="outline" 
                    className="flex items-center gap-2" 
                    onClick={() => setIsPaymentDialogOpen(true)}
                  >
                    <Check className="h-4 w-4" />
                    Record Payment
                  </Button>
                </CardHeader>
                <CardContent className="px-0">
                  {tenant.lastPaymentDate ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>{tenant.lastPaymentDate}</TableCell>
                          <TableCell>₹{tenant.rentAmount.toLocaleString('en-IN')}</TableCell>
                          <TableCell>Bank Transfer</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                              Paid
                            </Badge>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="text-center py-10 text-muted-foreground">
                      No payment records available
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
          
          {activeTab === "documents" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold">Documents</h2>
                  <p className="text-muted-foreground">Manage tenant documents</p>
                </div>
                <Button className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Upload Document
                </Button>
              </div>
              
              {tenant.documents.length > 0 ? (
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Document Name</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Uploaded</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {tenant.documents.map((doc, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{doc}</TableCell>
                            <TableCell>PDF</TableCell>
                            <TableCell>
                              {new Date(tenant.moveInDate).toLocaleDateString('en-IN')}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <FileText className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-16 border rounded-lg">
                  <FileText className="h-10 w-10 mx-auto text-muted-foreground/60" />
                  <h3 className="mt-4 text-lg font-medium">No documents uploaded</h3>
                  <p className="mt-2 text-muted-foreground max-w-md mx-auto">
                    Upload tenant documents like identification, rental agreement, or other important files.
                  </p>
                  <Button className="mt-4">
                    <FileText className="h-4 w-4 mr-2" />
                    Upload First Document
                  </Button>
                </div>
              )}
            </div>
          )}
          
          {activeTab === "mess" && (
            <MessManagement tenant={tenant} />
          )}
          
          {activeTab === "outings" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold">Outings & Leaves</h2>
                  <p className="text-muted-foreground">Track tenant movements and absences</p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex items-center gap-2"
                    onClick={() => setIsLeaveDialogOpen(true)}
                  >
                    <CalendarIcon className="h-4 w-4" />
                    Apply for Leave
                  </Button>
                  <Button 
                    className="flex items-center gap-2"
                    onClick={() => setIsOutingDialogOpen(true)}
                  >
                    <DoorOpen className="h-4 w-4" />
                    Record Outing
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Outings</CardTitle>
                    <CardDescription>Daily check-ins and check-outs</CardDescription>
                  </CardHeader>
                  <CardContent className="px-0">
                    {tenantOutings.length > 0 ? (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Purpose</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {tenantOutings.map(outing => (
                            <TableRow key={outing.id}>
                              <TableCell>
                                {formatDateTime(outing.checkOutTime).split(",")[0]}
                                <div className="text-xs text-muted-foreground">
                                  {formatDateTime(outing.checkOutTime).split(",")[1]}
                                </div>
                              </TableCell>
                              <TableCell>{outing.purpose}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className={
                                  outing.status === "out" 
                                    ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                                    : "bg-green-500/10 text-green-500 border-green-500/20"
                                }>
                                  {outing.status === "out" ? "Out" : "In"}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        No outing records available
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Leave Requests</CardTitle>
                    <CardDescription>Long absences from the PG</CardDescription>
                  </CardHeader>
                  <CardContent className="px-0">
                    {tenantLeaves.length > 0 ? (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Dates</TableHead>
                            <TableHead>Reason</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {tenantLeaves.map(leave => (
                            <TableRow key={leave.id}>
                              <TableCell>
                                {formatDate(leave.fromDate)} - {formatDate(leave.toDate)}
                                <div className="text-xs text-muted-foreground mt-1">
                                  <Badge variant="secondary" className="text-[10px] h-5">{leave.type}</Badge>
                                </div>
                              </TableCell>
                              <TableCell>{leave.reason}</TableCell>
                              <TableCell>
                                <Badge variant={
                                  leave.status === "approved" ? "outline" :
                                  leave.status === "pending" ? "secondary" : "outline"
                                } className={
                                  leave.status === "approved" 
                                    ? "bg-green-500/10 text-green-500 border-green-500/20"
                                    : leave.status === "pending"
                                    ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                                    : "bg-red-500/10 text-red-500 border-red-500/20"
                                }>
                                  {leave.status === "approved" ? "Approved" : 
                                  leave.status === "pending" ? "Pending" : "Rejected"}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        No leave records available
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
          
          {activeTab === "notes" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold">Notes</h2>
                  <p className="text-muted-foreground">Important information about the tenant</p>
                </div>
                <Button className="flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  Add Note
                </Button>
              </div>
              
              {tenant.notes ? (
                <Card>
                  <CardContent className="p-6">
                    <p>{tenant.notes}</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-16 border rounded-lg">
                  <FileText className="h-10 w-10 mx-auto text-muted-foreground/60" />
                  <h3 className="mt-4 text-lg font-medium">No notes available</h3>
                  <p className="mt-2 text-muted-foreground max-w-md mx-auto">
                    Add important notes about the tenant for future reference.
                  </p>
                  <Button className="mt-4">
                    <Edit className="h-4 w-4 mr-2" />
                    Add First Note
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <Dialog open={isOutingDialogOpen} onOpenChange={setIsOutingDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Record New Outing</DialogTitle>
          </DialogHeader>
          <OutingForm 
            onSubmit={handleAddOuting}
            defaultTenantName={tenant.name}
          />
        </DialogContent>
      </Dialog>
      
      <Dialog open={isLeaveDialogOpen} onOpenChange={setIsLeaveDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Apply for Leave</DialogTitle>
          </DialogHeader>
          <LeaveForm 
            onSubmit={handleAddLeave}
            defaultTenantName={tenant.name}
          />
        </DialogContent>
      </Dialog>
      
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Record Payment</DialogTitle>
          </DialogHeader>
          <RecordTenantPaymentForm
            tenant={{
              tenantId: tenant.id,
              name: tenant.name,
              room: tenant.unit,
              pendingAmount: tenant.rentAmount,
              rentAmount: tenant.rentAmount,
              dueDate: "5th of month",
              status: tenant.rentStatus === "Paid" ? "Paid" : 
                      tenant.rentStatus === "Pending" ? "Pending" : 
                      tenant.rentStatus === "Partially Paid" ? "Partially Paid" : "Overdue"
            }}
            onSubmit={handlePayment}
            onCancel={() => setIsPaymentDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
