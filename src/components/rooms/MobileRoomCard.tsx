
import React, { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DoorOpen, Users, IndianRupee, AirVent, ChevronDown, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface MobileRoomCardProps {
  id: string;
  number: string;
  floor: string;
  type: string;
  ac: boolean;
  sharing: string;
  maxOccupancy: number;
  currentOccupancy: number;
  amenities: string[];
  rent: number;
  rentPerHead: boolean;
  status: "Vacant" | "Occupied" | "Partially Occupied" | "Under Maintenance";
  tenants?: { id: string; name: string; image?: string }[];
}

export function MobileRoomCard({
  id,
  number,
  floor,
  type,
  ac,
  sharing,
  maxOccupancy,
  currentOccupancy,
  amenities,
  rent,
  rentPerHead,
  status,
  tenants = []
}: MobileRoomCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Occupied":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Vacant":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Partially Occupied":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "Under Maintenance":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "";
    }
  };

  const handleViewDetails = () => {
    navigate(`/rooms/${id}`);
  };

  return (
    <Card className="mb-3 overflow-hidden hover:shadow-sm transition-shadow duration-300">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center text-lg">
              <DoorOpen className="mr-2 h-4 w-4 text-muted-foreground" />
              Room {number}
            </CardTitle>
            <div className="text-sm text-muted-foreground">Floor {floor}</div>
          </div>
          <Badge variant="outline" className={getStatusColor(status)}>
            {status}
          </Badge>
        </div>
      </CardHeader>
      
      <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
        <CardContent className="pb-2">
          <div className="flex justify-between mb-2">
            <div className="flex items-center text-sm">
              <Users className="mr-1.5 h-4 w-4 text-muted-foreground" />
              <span>
                {sharing} ({currentOccupancy}/{maxOccupancy})
              </span>
            </div>
            <div className="flex items-center text-sm">
              <IndianRupee className="mr-1.5 h-4 w-4 text-muted-foreground" />
              <span>₹{rent.toLocaleString("en-IN")} {rentPerHead ? "per head" : "total"}</span>
            </div>
          </div>

          <CollapsibleTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full flex items-center justify-center py-1 -mx-2 mt-1"
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4 mr-1" />
              ) : (
                <ChevronDown className="h-4 w-4 mr-1" />
              )}
              {isExpanded ? "Show less" : "Show more"}
            </Button>
          </CollapsibleTrigger>

          <CollapsibleContent>
            <div className="space-y-3 mt-2 pt-2 border-t">
              <div className="text-sm">
                <span className="font-medium mr-1">Type:</span>
                {type} {ac && <span className="ml-1 text-xs">(AC)</span>}
              </div>

              {amenities.length > 0 && (
                <div className="text-sm">
                  <span className="font-medium">Amenities: </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {amenities.map((amenity) => (
                      <Badge key={amenity} variant="secondary" className="bg-muted text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {tenants.length > 0 && (
                <div className="text-sm">
                  <span className="font-medium">Tenants:</span>
                  <div className="flex items-center mt-1 gap-1">
                    {tenants.map((tenant) => (
                      <div key={tenant.id} className="flex items-center">
                        <Avatar className="h-6 w-6 mr-1">
                          <AvatarImage src={tenant.image} />
                          <AvatarFallback className="text-xs">
                            {tenant.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs">{tenant.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CollapsibleContent>
        </CardContent>
      </Collapsible>

      <CardFooter className="pt-0 pb-3">
        <Button variant="secondary" size="sm" className="w-full" onClick={handleViewDetails}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
