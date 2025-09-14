
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { BedDouble, Users, DoorOpen, IndianRupee, AirVent, Wifi } from "lucide-react";

interface RoomCardProps {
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

export function RoomCard({ 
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
}: RoomCardProps) {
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

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "ac":
      case "air conditioner":
        return <AirVent className="h-4 w-4" />;
      case "wifi":
      case "wi-fi":
        return <Wifi className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const handleViewDetails = () => {
    navigate(`/rooms/${id}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow duration-300">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center">
              <DoorOpen className="mr-2 h-5 w-5 text-muted-foreground" />
              Room {number}
            </CardTitle>
            <CardDescription>Floor {floor}</CardDescription>
          </div>
          <Badge variant="outline" className={getStatusColor(status)}>
            {status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="flex justify-between mb-4">
          <div className="flex items-center text-sm">
            <BedDouble className="mr-1.5 h-4 w-4 text-muted-foreground" />
            <span>{type} {ac && "(AC)"}</span>
          </div>
          <div className="flex items-center text-sm">
            <Users className="mr-1.5 h-4 w-4 text-muted-foreground" />
            <span>{sharing} ({currentOccupancy}/{maxOccupancy})</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center text-sm">
            <IndianRupee className="mr-1.5 h-4 w-4 text-muted-foreground" />
            <span>₹{rent.toLocaleString('en-IN')} {rentPerHead ? "per head" : "total"}</span>
          </div>
          
          {amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {amenities.slice(0, 3).map((amenity) => {
                const icon = getAmenityIcon(amenity);
                if (icon) {
                  return (
                    <Badge key={amenity} variant="secondary" className="bg-muted">
                      {icon}
                    </Badge>
                  );
                }
                return null;
              })}
              {amenities.length > 3 && (
                <Badge variant="secondary" className="bg-muted">
                  +{amenities.length - 3} more
                </Badge>
              )}
            </div>
          )}
          
          {tenants.length > 0 && (
            <div className="flex gap-1 -space-x-2">
              {tenants.slice(0, 3).map((tenant) => (
                <Avatar key={tenant.id} className="h-8 w-8 border-2 border-background">
                  <AvatarImage src={tenant.image} />
                  <AvatarFallback className="text-xs">
                    {tenant.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              ))}
              {tenants.length > 3 && (
                <Avatar className="h-8 w-8 border-2 border-background bg-muted">
                  <AvatarFallback className="text-xs">+{tenants.length - 3}</AvatarFallback>
                </Avatar>
              )}
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" className="w-full" onClick={handleViewDetails}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
