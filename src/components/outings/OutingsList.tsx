
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Clock, Calendar, MapPin, ChevronDown, ArrowUpDown, FileText } from "lucide-react";
import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useIsMobile } from "@/hooks/use-mobile";
import { format12Hour } from "@/lib/date";

// Mock data for outings
const OUTINGS = [
  {
    id: 1,
    tenantId: 1,
    tenantName: "Rahul Sharma",
    room: "Room 101",
    date: new Date(2025, 3, 10), // April 10, 2025
    outingType: "short",
    expectedReturnTime: "18:00",
    actualReturnTime: "17:45",
    destination: "Shopping Mall",
    purpose: "Personal Shopping",
    status: "completed",
    note: ""
  },
  {
    id: 2,
    tenantId: 3,
    tenantName: "Amit Kumar",
    room: "Room 103",
    date: new Date(2025, 3, 10), // April 10, 2025
    outingType: "day",
    expectedReturnTime: "20:00",
    actualReturnTime: "",
    destination: "City Center",
    purpose: "Meeting Friends",
    status: "ongoing",
    note: "Will call if delayed"
  },
  {
    id: 3,
    tenantId: 4,
    tenantName: "Sunita Verma",
    room: "Room 201",
    date: new Date(2025, 3, 9), // April 9, 2025
    outingType: "overnight",
    expectedReturnTime: "12:00",
    actualReturnTime: "14:30",
    destination: "Family Home",
    purpose: "Family Function",
    status: "completed",
    note: "Returned late due to traffic"
  },
  {
    id: 4,
    tenantId: 6,
    tenantName: "Ananya Desai",
    room: "Room 203",
    date: new Date(2025, 3, 11), // April 11, 2025
    outingType: "weekend",
    expectedReturnTime: "19:00",
    actualReturnTime: "",
    destination: "Home Town",
    purpose: "Weekend Visit",
    status: "upcoming",
    note: ""
  },
  {
    id: 5,
    tenantId: 2,
    tenantName: "Priya Patel",
    room: "Room 102",
    date: new Date(2025, 3, 8), // April 8, 2025
    outingType: "short",
    expectedReturnTime: "21:00",
    actualReturnTime: "20:30",
    destination: "Movie Theater",
    purpose: "Watch Movie",
    status: "completed",
    note: ""
  }
];

export default function OutingsList() {
  const [searchQuery, setSearchQuery] = useState("");
  const isMobile = useIsMobile();
  
  // Filter outings based on search query
  const filteredOutings = OUTINGS.filter(outing => 
    outing.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    outing.room.toLowerCase().includes(searchQuery.toLowerCase()) ||
    outing.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
    outing.purpose.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200">Completed</Badge>;
      case "ongoing":
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-200">Ongoing</Badge>;
      case "upcoming":
        return <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-200">Upcoming</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  const getOutingTypeBadge = (type: string) => {
    switch (type) {
      case "short":
        return <Badge variant="secondary" className="bg-slate-200">Short</Badge>;
      case "day":
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Day Out</Badge>;
      case "overnight":
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800">Overnight</Badge>;
      case "weekend":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Weekend</Badge>;
      default:
        return <Badge variant="secondary">{type}</Badge>;
    }
  };
  
  // Mobile card view for each outing
  const OutingCard = ({ outing }: { outing: typeof OUTINGS[0] }) => (
    <Card className="mb-4">
      <CardContent className="pt-6">
        <div className="flex items-center gap-3 mb-4">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary">
              {outing.tenantName.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold">{outing.tenantName}</div>
            <div className="text-sm text-muted-foreground">{outing.room}</div>
          </div>
          <div className="ml-auto">
            {getStatusBadge(outing.status)}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{format(outing.date, "MMM dd, yyyy")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>
              Return by {format12Hour(outing.expectedReturnTime)}
            </span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{outing.destination}</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span>{outing.purpose}</span>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t flex justify-between items-center">
          <div>
            {getOutingTypeBadge(outing.outingType)}
          </div>
          {outing.status === "ongoing" && (
            <Button size="sm" variant="outline">
              Mark Returned
            </Button>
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
          {filteredOutings.length > 0 ? (
            filteredOutings.map(outing => (
              <OutingCard key={outing.id} outing={outing} />
            ))
          ) : (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                No outings found matching your search criteria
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
                      <Calendar className="h-4 w-4" />
                      Date
                    </div>
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      Return Time
                    </div>
                  </TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOutings.length > 0 ? (
                  filteredOutings.map((outing) => (
                    <TableRow key={outing.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {outing.tenantName.split(" ").map(n => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{outing.tenantName}</div>
                            <div className="text-xs text-muted-foreground">{outing.room}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{format(outing.date, "MMM dd, yyyy")}</TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm">Expected: {format12Hour(outing.expectedReturnTime)}</div>
                          {outing.actualReturnTime && (
                            <div className="text-xs text-muted-foreground">
                              Actual: {format12Hour(outing.actualReturnTime)}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm">{outing.destination}</div>
                          <div className="text-xs text-muted-foreground">{outing.purpose}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getOutingTypeBadge(outing.outingType)}</TableCell>
                      <TableCell>{getStatusBadge(outing.status)}</TableCell>
                      <TableCell className="text-right">
                        {outing.status === "ongoing" && (
                          <Button variant="outline" size="sm">
                            Mark Returned
                          </Button>
                        )}
                        {outing.status === "upcoming" && (
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No outings found matching your search criteria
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
