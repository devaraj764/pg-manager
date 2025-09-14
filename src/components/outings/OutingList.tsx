
import { useState } from "react";
import { Outing } from "@/types/outingLeave";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DoorOpen } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useIsMobile } from "@/hooks/use-mobile";

interface OutingListProps {
  outings: Outing[];
  onCheckIn: (outingId: number) => void;
}

export default function OutingList({ outings, onCheckIn }: OutingListProps) {
  const isMobile = useIsMobile();
  
  const getStatusBadge = (status: Outing["status"]) => {
    switch (status) {
      case "out":
        return <Badge variant="default" className="bg-yellow-600">Currently Out</Badge>;
      case "in":
        return <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Checked In</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Pending</Badge>;
      default:
        return null;
    }
  };

  const formatTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const isLate = (outing: Outing) => {
    return outing.status === "out" && new Date(outing.expectedReturnTime) < new Date();
  };

  if (outings.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No outings found.
      </div>
    );
  }

  return isMobile ? (
    <div className="divide-y">
      {outings.map((outing) => (
        <div 
          key={outing.id} 
          className={`p-3 ${isLate(outing) && outing.status === "out" ? 'bg-red-50/50 dark:bg-red-950/20' : ''}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 border">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                  {outing.tenantName.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{outing.tenantName}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{outing.purpose}</p>
              </div>
            </div>
            {getStatusBadge(outing.status)}
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="text-xs">
              <p className="text-muted-foreground">Out:</p>
              <p>{formatTime(outing.checkOutTime)}</p>
            </div>
            <div className="text-xs">
              <p className="text-muted-foreground">Expected Return:</p>
              <p className={isLate(outing) && outing.status === "out" ? "text-red-600 font-medium" : ""}>
                {formatTime(outing.expectedReturnTime)}
                {isLate(outing) && outing.status === "out" && " (Late)"}
              </p>
            </div>
          </div>
          
          {outing.status === "out" ? (
            <Button 
              className="w-full mt-3" 
              size="sm"
              onClick={() => onCheckIn(outing.id)}
            >
              <DoorOpen className="w-4 h-4 mr-2" />
              Check In
            </Button>
          ) : outing.checkInTime && (
            <div className="mt-3 text-xs text-center text-muted-foreground">
              Returned at {formatTime(outing.checkInTime)}
            </div>
          )}
        </div>
      ))}
    </div>
  ) : (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Tenant</TableHead>
            <TableHead className="hidden md:table-cell">Purpose</TableHead>
            <TableHead>Out Time</TableHead>
            <TableHead className="hidden md:table-cell">Expected Return</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {outings.map((outing) => (
            <TableRow key={outing.id} className={`group hover:bg-muted/50 ${isLate(outing) ? 'bg-red-50/50 dark:bg-red-950/30' : ''}`}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs">
                      {outing.tenantName.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span>{outing.tenantName}</span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {outing.purpose}
              </TableCell>
              <TableCell>
                {formatTime(outing.checkOutTime)}
              </TableCell>
              <TableCell className={`hidden md:table-cell ${isLate(outing) ? 'text-red-600 font-medium' : ''}`}>
                {formatTime(outing.expectedReturnTime)}
              </TableCell>
              <TableCell>
                {getStatusBadge(outing.status)}
              </TableCell>
              <TableCell className="text-right">
                {outing.status === "out" && (
                  <Button 
                    size="sm" 
                    onClick={() => onCheckIn(outing.id)}
                  >
                    <DoorOpen className="w-4 h-4 mr-2" />
                    Check In
                  </Button>
                )}
                {outing.status === "in" && (
                  <div className="text-sm text-muted-foreground">
                    Returned at {outing.checkInTime && formatTime(outing.checkInTime)}
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
