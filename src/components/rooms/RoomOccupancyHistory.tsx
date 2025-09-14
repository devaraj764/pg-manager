
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarRange, Users } from "lucide-react";

interface OccupancyRecord {
  startDate: string;
  endDate: string | null;
  tenantIds: string[];
}

interface RoomOccupancyHistoryProps {
  history: OccupancyRecord[];
  getTenantNames: (tenantIds: string[]) => string;
}

export function RoomOccupancyHistory({ history, getTenantNames }: RoomOccupancyHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Occupancy History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {history.length > 0 ? (
          <div className="relative space-y-4">
            {history.map((record, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-14 mt-0.5">
                  <Badge variant={record.endDate ? "outline" : "default"} className="whitespace-nowrap">
                    {record.endDate ? "Past" : "Current"}
                  </Badge>
                </div>
                <div className="flex-grow pb-5 border-l pl-6 border-border/50 relative">
                  {/* Bullet point on the timeline */}
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1.5" />
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm font-medium">
                      <CalendarRange className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span>
                        {record.startDate} — {record.endDate || "Present"}
                      </span>
                    </div>
                    
                    <div className="text-sm">
                      <p className="text-muted-foreground">Tenants:</p>
                      <p>{getTenantNames(record.tenantIds)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-muted-foreground">
            No occupancy history available for this room.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
