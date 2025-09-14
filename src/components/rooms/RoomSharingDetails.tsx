
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BedDouble, Users, User, UserX } from "lucide-react";

interface RoomSharingDetailsProps {
  type: string;
  sharing: string;
  maxOccupancy: number;
  currentOccupancy: number;
  currentTenants: { id: string; name: string; phone?: string; image?: string; }[];
}

export function RoomSharingDetails({ 
  type, 
  sharing, 
  maxOccupancy, 
  currentOccupancy,
  currentTenants
}: RoomSharingDetailsProps) {
  const getOccupancyText = () => {
    if (currentOccupancy === 0) {
      return "Vacant room";
    } else if (currentOccupancy < maxOccupancy) {
      return `${currentOccupancy} out of ${maxOccupancy} beds occupied`;
    } else {
      return "Fully occupied";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sharing & Occupancy</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Room Configuration</h3>
              <div className="flex items-center gap-2 text-sm">
                <BedDouble className="h-5 w-5 text-muted-foreground" />
                <span>{type} Room</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Sharing Type</h3>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-5 w-5 text-muted-foreground" />
                <span>{sharing} Sharing ({maxOccupancy} person{maxOccupancy > 1 ? 's' : ''})</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Current Occupancy</h3>
              <div className="flex items-center gap-2">
                <Badge variant={currentOccupancy === 0 ? "outline" : 
                       currentOccupancy < maxOccupancy ? "secondary" : "default"}>
                  {getOccupancyText()}
                </Badge>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">Current Tenants</h3>
            
            {currentTenants.length > 0 ? (
              <div className="space-y-3">
                {currentTenants.map(tenant => (
                  <div key={tenant.id} className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={tenant.image} />
                      <AvatarFallback>
                        {tenant.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{tenant.name}</p>
                      {tenant.phone && <p className="text-sm text-muted-foreground">{tenant.phone}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-32 border rounded-md border-dashed">
                <div className="text-center text-muted-foreground">
                  <UserX className="h-10 w-10 mx-auto mb-2" />
                  <p>No tenants currently assigned</p>
                </div>
              </div>
            )}
            
            {currentOccupancy < maxOccupancy && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">
                  {maxOccupancy - currentOccupancy} vacant position{maxOccupancy - currentOccupancy > 1 ? 's' : ''} available
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
