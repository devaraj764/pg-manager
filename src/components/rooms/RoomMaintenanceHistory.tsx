
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, AlertCircle, CheckCircle, Clock } from "lucide-react";

interface MaintenanceRecord {
  date: string;
  issue: string;
  status: string;
  assignedTo?: string;
  resolvedDate?: string;
  cost?: number;
}

interface RoomMaintenanceHistoryProps {
  history: MaintenanceRecord[];
}

export function RoomMaintenanceHistory({ history }: RoomMaintenanceHistoryProps) {
  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "resolved":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
      case "open":
        return <Clock className="h-4 w-4" />;
      case "in progress":
        return <Wrench className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "resolved":
        return "outline";
      case "pending":
      case "open":
        return "default";
      case "in progress":
        return "secondary";
      default:
        return "destructive";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wrench className="h-5 w-5" />
          Maintenance History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {history.length > 0 ? (
          <div className="relative space-y-4">
            {history.map((record, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-24 mt-0.5 text-sm">
                  {record.date}
                </div>
                <div className="flex-grow pb-5 border-l pl-6 border-border/50 relative">
                  {/* Bullet point on the timeline */}
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1.5" />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-medium">{record.issue}</span>
                      <Badge variant={getStatusBadge(record.status)} className="flex items-center gap-1">
                        {getStatusIcon(record.status)}
                        {record.status}
                      </Badge>
                    </div>
                    
                    {record.assignedTo && (
                      <p className="text-sm text-muted-foreground">
                        Assigned to: {record.assignedTo}
                      </p>
                    )}
                    
                    {record.cost && (
                      <p className="text-sm text-muted-foreground">
                        Cost: ₹{record.cost.toLocaleString('en-IN')}
                      </p>
                    )}
                    
                    {record.resolvedDate && (
                      <p className="text-sm text-muted-foreground">
                        Resolved on: {record.resolvedDate}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-muted-foreground">
            No maintenance history available for this room.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
