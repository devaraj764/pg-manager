
import { Check, Clock, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const maintenanceRequests = [
  {
    id: 1,
    title: "Water leakage in bathroom",
    unit: "Room 103",
    status: "In Progress",
    priority: "High",
    date: "01 Apr 2025",
  },
  {
    id: 2,
    title: "Electrical socket not working",
    unit: "Room 203",
    status: "Pending",
    priority: "Medium",
    date: "31 Mar 2025",
  },
  {
    id: 3,
    title: "AC not cooling properly",
    unit: "Room 305",
    status: "Completed",
    priority: "Medium",
    date: "29 Mar 2025",
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Completed":
      return <Check className="w-4 h-4" />;
    case "In Progress":
      return <Wrench className="w-4 h-4" />;
    case "Pending":
      return <Clock className="w-4 h-4" />;
    default:
      return null;
  }
};

export default function RecentMaintenance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Maintenance Requests</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {maintenanceRequests.map((request) => (
            <div key={request.id} className="border-b pb-3 last:border-0 last:pb-0">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-medium">{request.title}</h4>
                <Badge 
                  variant={
                    request.status === "Completed" ? "outline" : 
                    request.status === "In Progress" ? "secondary" : "default"
                  }
                  className="flex items-center gap-1"
                >
                  {getStatusIcon(request.status)}
                  {request.status}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground">
                <p>Harmony PG - {request.unit}</p>
                <div className="flex justify-between mt-1">
                  <span className="text-xs">
                    Priority: <span className={
                      request.priority === "High" ? "text-red-500" : 
                      request.priority === "Medium" ? "text-orange-500" : "text-green-500"
                    }>{request.priority}</span>
                  </span>
                  <span className="text-xs">{request.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
