
import { Clock, MoreVertical, CircleCheck, Wrench, UserPlus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { MaintenanceRequest } from "@/components/maintenance/AddRequestForm";

interface MobileMaintenanceCardProps {
  request: MaintenanceRequest;
  onUpdate: (status: "Pending" | "In Progress" | "Scheduled" | "Completed") => void;
  onAssign: () => void;
  staffName: string | null;
}

export function MobileMaintenanceCard({ request, onUpdate, onAssign, staffName }: MobileMaintenanceCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "in progress":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "scheduled":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "text-red-500";
      case "medium":
        return "text-orange-500";
      case "low":
        return "text-green-500";
      default:
        return "text-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return <CircleCheck className="h-4 w-4" />;
      case "in progress":
      case "scheduled":
        return <Clock className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start">
            <div className="mr-3 p-2 rounded-full bg-secondary/10">
              <Wrench className="h-4 w-4 text-secondary" />
            </div>
            <div>
              <h3 className="font-medium text-base leading-tight">{request.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="text-xs py-0 h-5">
                  {request.type}
                </Badge>
                <Badge 
                  variant="outline" 
                  className={`flex items-center gap-1 text-xs py-0 h-5 ${getStatusBadge(request.status)}`}
                >
                  {getStatusIcon(request.status)}
                  {request.status}
                </Badge>
              </div>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onAssign()}>
                Assign Staff
              </DropdownMenuItem>
              {request.status !== "Completed" && (
                <>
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
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
          {request.description}
        </p>
        
        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <p className="text-xs text-muted-foreground">Location</p>
            <p className="text-sm font-medium">{request.unit}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Reported On</p>
            <p className="text-sm font-medium">{request.date}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <p className="text-xs text-muted-foreground">Priority</p>
            <p className={`text-sm font-medium ${getPriorityColor(request.priority)}`}>
              {request.priority}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Assigned To</p>
            <p className="text-sm font-medium truncate">
              {staffName || "Not assigned"}
            </p>
          </div>
        </div>
        
        <div className="flex gap-2 mt-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 h-9" 
            onClick={onAssign}
          >
            <UserPlus className="h-4 w-4 mr-1" />
            {staffName ? "Reassign" : "Assign"}
          </Button>
          
          {request.status !== "Completed" ? (
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 h-9" 
              onClick={() => onUpdate("Completed")}
            >
              <CircleCheck className="h-4 w-4 mr-1" />
              Complete
            </Button>
          ) : (
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 h-9 text-green-500" 
              disabled
            >
              <CircleCheck className="h-4 w-4 mr-1" />
              Completed
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
