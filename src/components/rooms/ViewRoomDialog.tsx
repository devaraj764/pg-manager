
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Users, Bed } from "lucide-react";
import { Separator } from "@/components/ui/separator";

// Using the sample room data from Rooms.tsx
const roomsData = [
  {
    id: 1,
    number: "101",
    type: "single",
    floor: "1",
    status: "occupied",
    occupancy: "full",
    occupants: ["Rahul Sharma"],
    rent: 8000,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe"]
  },
  {
    id: 2,
    number: "102",
    type: "double",
    floor: "1",
    status: "occupied",
    occupancy: "partial",
    occupants: ["Priya Patel"],
    rent: 6500,
    amenities: ["AC", "Common Bathroom", "Study Table", "Wardrobe"]
  },
  {
    id: 3,
    number: "103",
    type: "single",
    floor: "1",
    status: "vacant",
    occupancy: "empty",
    occupants: [],
    rent: 7500,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe"]
  },
  {
    id: 4,
    number: "201",
    type: "double",
    floor: "2",
    status: "occupied",
    occupancy: "full",
    occupants: ["Amit Kumar", "Vikrant Singh"],
    rent: 12000,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe", "Balcony"]
  },
  {
    id: 5,
    number: "202",
    type: "triple",
    floor: "2",
    status: "occupied",
    occupancy: "partial",
    occupants: ["Sunita Verma", "Neha Gupta"],
    rent: 15000,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe", "Balcony"]
  },
  {
    id: 6,
    number: "203",
    type: "suite",
    floor: "2",
    status: "maintenance",
    occupancy: "empty",
    occupants: [],
    rent: 20000,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe", "Balcony", "Mini Fridge"]
  },
  {
    id: 7,
    number: "301",
    type: "single",
    floor: "3",
    status: "occupied",
    occupancy: "full",
    occupants: ["Ananya Desai"],
    rent: 8500,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe"]
  },
  {
    id: 8,
    number: "302",
    type: "double",
    floor: "3",
    status: "vacant",
    occupancy: "empty",
    occupants: [],
    rent: 13000,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe", "Balcony"]
  },
  {
    id: 9,
    number: "401",
    type: "triple",
    floor: "4",
    status: "reserved",
    occupancy: "empty",
    occupants: [],
    rent: 16000,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe", "Balcony"]
  },
  {
    id: 10,
    number: "402",
    type: "suite",
    floor: "4",
    status: "occupied",
    occupancy: "full",
    occupants: ["Rohan Joshi"],
    rent: 22000,
    amenities: ["AC", "Attached Bathroom", "Study Table", "Wardrobe", "Balcony", "Mini Fridge", "TV"]
  },
];

interface ViewRoomDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ViewRoomDialog({ open, onOpenChange }: ViewRoomDialogProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState<typeof roomsData[0] | null>(null);

  useEffect(() => {
    const roomId = searchParams.get('id');
    if (roomId) {
      const room = roomsData.find(r => r.id === parseInt(roomId));
      setSelectedRoom(room || null);
      onOpenChange(true);
    } else {
      setSelectedRoom(null);
    }
  }, [searchParams, onOpenChange]);

  const handleClose = () => {
    navigate('/rooms');
    onOpenChange(false);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "occupied": return "bg-green-100 text-green-800";
      case "vacant": return "bg-blue-100 text-blue-800";
      case "maintenance": return "bg-red-100 text-red-800";
      case "reserved": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (!selectedRoom) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center justify-between">
            <span>Room {selectedRoom.number}</span>
            <Badge className={getStatusColor(selectedRoom.status)}>
              {selectedRoom.status.charAt(0).toUpperCase() + selectedRoom.status.slice(1)}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Room Details</h3>
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium capitalize">{selectedRoom.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Floor</span>
                    <span className="font-medium">{selectedRoom.floor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Occupancy</span>
                    <span className="font-medium capitalize">{selectedRoom.occupancy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rent</span>
                    <span className="font-medium">₹{selectedRoom.rent}/month</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Occupants</h3>
              <Card>
                <CardContent className="p-4">
                  {selectedRoom.occupants.length > 0 ? (
                    <div className="space-y-2">
                      {selectedRoom.occupants.map((occupant, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{occupant}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Bed className="h-4 w-4" />
                      <span>No occupants</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Amenities</h3>
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  {selectedRoom.amenities.map((amenity, index) => (
                    <Badge key={index} variant="outline" className="px-2 py-1">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator />

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleClose}>
              Close
            </Button>
            <Button>
              <Edit className="h-4 w-4 mr-2" />
              Edit Room
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
