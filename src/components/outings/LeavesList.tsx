
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Calendar, CalendarDays, MapPin, Phone, FileText } from "lucide-react";
import { format, differenceInDays } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useIsMobile } from "@/hooks/use-mobile";

// Mock data for leaves
const LEAVES = [
  {
    id: 1,
    tenantId: 2,
    tenantName: "Priya Patel",
    room: "Room 102",
    startDate: new Date(2025, 3, 15), // April 15, 2025
    endDate: new Date(2025, 3, 20), // April 20, 2025
    leaveType: "hometown",
    destination: "Mumbai",
    contactNumber: "+91 98765 43210",
    reason: "Family function",
    approvalStatus: "approved"
  },
  {
    id: 2,
    tenantId: 5,
    tenantName: "Vivek Singh",
    room: "Room 202",
    startDate: new Date(2025, 3, 18), // April 18, 2025
    endDate: new Date(2025, 3, 25), // April 25, 2025
    leaveType: "vacation",
    destination: "Goa",
    contactNumber: "+91 87654 32109",
    reason: "Vacation with friends",
    approvalStatus: "pending"
  },
  {
    id: 3,
    tenantId: 8,
    tenantName: "Neha Gupta",
    room: "Room 302",
    startDate: new Date(2025, 3, 10), // April 10, 2025
    endDate: new Date(2025, 3, 12), // April 12, 2025
    leaveType: "family",
    destination: "Delhi",
    contactNumber: "+91 76543 21098",
    reason: "Sister's wedding",
    approvalStatus: "approved"
  },
  {
    id: 4,
    tenantId: 3,
    tenantName: "Amit Kumar",
    room: "Room 103",
    startDate: new Date(2025, 3, 22), // April 22, 2025
    endDate: new Date(2025, 3, 30), // April 30, 2025
    leaveType: "medical",
    destination: "Bangalore",
    contactNumber: "+91 65432 10987",
    reason: "Medical treatment",
    approvalStatus: "pending"
  },
  {
    id: 5,
    tenantId: 7,
    tenantName: "Rajesh Kulkarni",
    room: "Room 301",
    startDate: new Date(2025, 3, 5), // April 5, 2025
    endDate: new Date(2025, 3, 7), // April 7, 2025
    leaveType: "other",
    destination: "Chennai",
    contactNumber: "+91 54321 09876",
    reason: "Interview",
    approvalStatus: "rejected"
  }
];

export default function LeavesList() {
  const [searchQuery, setSearchQuery] = useState("");
  const isMobile = useIsMobile();
  
  // Filter leaves based on search query
  const filteredLeaves = LEAVES.filter(leave => 
    leave.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    leave.room.toLowerCase().includes(searchQuery.toLowerCase()) ||
    leave.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
    leave.reason.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const getApprovalStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200">Approved</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-200">Pending</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-200">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  const getLeaveTypeBadge = (type: string) => {
    switch (type) {
      case "hometown":
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Hometown</Badge>;
      case "vacation":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Vacation</Badge>;
      case "family":
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800">Family</Badge>;
      case "medical":
        return <Badge variant="secondary" className="bg-red-100 text-red-800">Medical</Badge>;
      case "other":
        return <Badge variant="secondary" className="bg-slate-200">Other</Badge>;
      default:
        return <Badge variant="secondary">{type}</Badge>;
    }
  };
  
  // Mobile card view for each leave
  const LeaveCard = ({ leave }: { leave: typeof LEAVES[0] }) => (
    <Card className="mb-4">
      <CardContent className="pt-6">
        <div className="flex items-center gap-3 mb-4">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary">
              {leave.tenantName.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold">{leave.tenantName}</div>
            <div className="text-sm text-muted-foreground">{leave.room}</div>
          </div>
          <div className="ml-auto">
            {getApprovalStatusBadge(leave.approvalStatus)}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <div className="flex items-center gap-2 col-span-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{format(leave.startDate, "MMM dd")} - {format(leave.endDate, "MMM dd, yyyy")}</span>
            <span className="ml-1 text-xs text-muted-foreground">
              ({differenceInDays(leave.endDate, leave.startDate) + 1} days)
            </span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{leave.destination}</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span>{leave.contactNumber}</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span>{leave.reason}</span>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t flex justify-between items-center">
          <div>
            {getLeaveTypeBadge(leave.leaveType)}
          </div>
          {leave.approvalStatus === "pending" && (
            <div>
              <Button size="sm" variant="outline" className="mr-2">
                Reject
              </Button>
              <Button size="sm">
                Approve
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tenant, room, or destination..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          <span className="hidden sm:inline">Filter</span>
        </Button>
      </div>
      
      {isMobile ? (
        <div>
          {filteredLeaves.length > 0 ? (
            filteredLeaves.map(leave => (
              <LeaveCard key={leave.id} leave={leave} />
            ))
          ) : (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                No leave requests found matching your search criteria
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tenant</TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1">
                      <CalendarDays className="h-4 w-4" />
                      Duration
                    </div>
                  </TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeaves.length > 0 ? (
                  filteredLeaves.map((leave) => (
                    <TableRow key={leave.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {leave.tenantName.split(" ").map(n => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{leave.tenantName}</div>
                            <div className="text-xs text-muted-foreground">{leave.room}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm">{format(leave.startDate, "MMM dd")} - {format(leave.endDate, "MMM dd")}</div>
                          <div className="text-xs text-muted-foreground">
                            {differenceInDays(leave.endDate, leave.startDate) + 1} days
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{leave.destination}</TableCell>
                      <TableCell>{leave.reason}</TableCell>
                      <TableCell>{leave.contactNumber}</TableCell>
                      <TableCell>{getLeaveTypeBadge(leave.leaveType)}</TableCell>
                      <TableCell>{getApprovalStatusBadge(leave.approvalStatus)}</TableCell>
                      <TableCell className="text-right">
                        {leave.approvalStatus === "pending" && (
                          <div>
                            <Button variant="outline" size="sm" className="mr-2">
                              Reject
                            </Button>
                            <Button size="sm">
                              Approve
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No leave requests found matching your search criteria
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
