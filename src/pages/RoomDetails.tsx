
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, Pencil, BookUser, CheckCircle, Trash2, BedDouble, User, Users, IndianRupee, Clipboard, CalendarClock, Wifi, AirVent, DoorOpen } from "lucide-react";
import { RoomAmenities } from "@/components/rooms/RoomAmenities";
import { RoomSharingDetails } from "@/components/rooms/RoomSharingDetails";
import { RoomFinanceDetails } from "@/components/rooms/RoomFinanceDetails";
import { RoomOccupancyHistory } from "@/components/rooms/RoomOccupancyHistory";
import { RoomMaintenanceHistory } from "@/components/rooms/RoomMaintenanceHistory";
import { RoomEditDialog } from "@/components/rooms/RoomEditDialog";

// Mock data - in a real app, this would come from an API or database
const mockRoomData = {
  "101": {
    id: "101",
    number: "101",
    floor: "1",
    type: "Premium",
    ac: true,
    sharing: "Triple",
    maxOccupancy: 3,
    currentOccupancy: 3,
    amenities: ["Wi-Fi", "Attached Bathroom", "AC", "Study Table", "Wardrobe", "TV"],
    rent: 7500,
    rentFrequency: "Monthly",
    rentPerHead: true,
    status: "Occupied",
    notes: "Corner room with extra window. Good natural light.",
    maintenanceHistory: [
      { date: "15 Mar 2025", issue: "AC servicing", status: "Completed" },
      { date: "02 Feb 2025", issue: "Bathroom tap leakage", status: "Completed" }
    ],
    occupancyHistory: [
      { startDate: "10 Jan 2025", endDate: null, tenantIds: ["1", "2", "3"] }
    ]
  },
  "102": {
    id: "102",
    number: "102",
    floor: "1",
    type: "Standard",
    ac: false,
    sharing: "Double",
    maxOccupancy: 2,
    currentOccupancy: 1,
    amenities: ["Wi-Fi", "Attached Bathroom", "Study Table", "Wardrobe"],
    rent: 6000,
    rentFrequency: "Monthly",
    rentPerHead: true,
    status: "Partially Occupied",
    notes: "Middle room with standard facilities.",
    maintenanceHistory: [
      { date: "25 Feb 2025", issue: "Door lock replacement", status: "Completed" }
    ],
    occupancyHistory: [
      { startDate: "05 Feb 2025", endDate: null, tenantIds: ["4"] }
    ]
  },
  "201": {
    id: "201",
    number: "201",
    floor: "2",
    type: "Deluxe",
    ac: true,
    sharing: "Single",
    maxOccupancy: 1,
    currentOccupancy: 1,
    amenities: ["Wi-Fi", "Attached Bathroom", "AC", "Study Table", "Wardrobe", "TV", "Mini Fridge"],
    rent: 12000,
    rentFrequency: "Monthly",
    rentPerHead: false,
    status: "Occupied",
    notes: "Premium single room with additional amenities.",
    maintenanceHistory: [
      { date: "10 Mar 2025", issue: "Mini fridge servicing", status: "Completed" }
    ],
    occupancyHistory: [
      { startDate: "15 Dec 2024", endDate: null, tenantIds: ["5"] }
    ]
  }
};

// Mock data for tenants
const mockTenants = {
  "1": { id: "1", name: "Rahul Sharma", phone: "9876543210" },
  "2": { id: "2", name: "Priya Patel", phone: "8765432109" },
  "3": { id: "3", name: "Amit Kumar", phone: "7654321098" },
  "4": { id: "4", name: "Sunita Verma", phone: "6543210987" },
  "5": { id: "5", name: "Vikram Singh", phone: "9876123450" }
};

export default function RoomDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [room, setRoom] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would be an API call
    setLoading(true);
    
    setTimeout(() => {
      // Simulating API delay
      if (id && mockRoomData[id]) {
        setRoom(mockRoomData[id]);
      }
      setLoading(false);
    }, 300);
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Room Not Found</h2>
        <p className="text-muted-foreground mb-4">The room you're looking for doesn't exist or you don't have access to it.</p>
        <Button onClick={() => navigate('/rooms')}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Rooms
        </Button>
      </div>
    );
  }

  const getTenantNames = (tenantIds: string[]) => {
    return tenantIds.map(id => mockTenants[id]?.name || 'Unknown').join(', ');
  };

  const handleEditRoom = (updatedRoom: any) => {
    // In a real app, this would be an API call
    setRoom({...room, ...updatedRoom});
    setIsEditing(false);
    
    toast({
      title: "Room Updated",
      description: `Room ${room.number} has been successfully updated.`,
    });
  };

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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => navigate('/rooms')}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">Room {room.number}</h1>
          <Badge variant="outline" className={getStatusColor(room.status)}>
            {room.status}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit Room
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Room Details</CardTitle>
            <Badge className="capitalize">
              {room.type} {room.ac ? 'with AC' : ''}
            </Badge>
          </div>
          <CardDescription>Floor {room.floor} • {room.sharing} Sharing</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1.5">Room Configuration</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <BedDouble className="h-5 w-5 text-muted-foreground" />
                  <span>{room.type}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span>{room.sharing} ({room.currentOccupancy}/{room.maxOccupancy})</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1.5">Rent Details</h3>
              <div className="flex items-center gap-1.5">
                <IndianRupee className="h-5 w-5 text-muted-foreground" />
                <span>₹{room.rent.toLocaleString('en-IN')} {room.rentPerHead ? 'per head' : 'total'}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <CalendarClock className="h-5 w-5 text-muted-foreground" />
                <span>{room.rentFrequency}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Key Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {room.amenities.slice(0, 5).map((amenity: string) => (
                <Badge key={amenity} variant="secondary" className="bg-primary/5">
                  {amenity}
                </Badge>
              ))}
              {room.amenities.length > 5 && (
                <Badge variant="secondary" className="bg-primary/5">
                  +{room.amenities.length - 5} more
                </Badge>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Current Occupants</h3>
            {room.currentOccupancy > 0 ? (
              <div className="space-y-2">
                {room.occupancyHistory[0]?.tenantIds.map((tenantId: string) => (
                  <div key={tenantId} className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{mockTenants[tenantId]?.name || 'Unknown'}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-muted-foreground">Currently vacant</div>
            )}
          </div>
        </CardContent>
        {room.notes && (
          <>
            <Separator />
            <CardFooter className="pt-4">
              <div className="w-full">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Clipboard className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Notes</span>
                </div>
                <p className="text-sm text-muted-foreground">{room.notes}</p>
              </div>
            </CardFooter>
          </>
        )}
      </Card>

      <Tabs defaultValue="amenities" className="w-full">
        <TabsList className="grid grid-cols-2 md:grid-cols-4 h-auto">
          <TabsTrigger value="amenities">Amenities</TabsTrigger>
          <TabsTrigger value="sharing">Sharing Details</TabsTrigger>
          <TabsTrigger value="finance">Financial Info</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="amenities" className="mt-4">
          <RoomAmenities amenities={room.amenities} />
        </TabsContent>
        
        <TabsContent value="sharing" className="mt-4">
          <RoomSharingDetails 
            type={room.type}
            sharing={room.sharing}
            maxOccupancy={room.maxOccupancy}
            currentOccupancy={room.currentOccupancy}
            currentTenants={room.occupancyHistory[0]?.tenantIds.map((id: string) => mockTenants[id]) || []}
          />
        </TabsContent>
        
        <TabsContent value="finance" className="mt-4">
          <RoomFinanceDetails 
            rent={room.rent}
            rentFrequency={room.rentFrequency}
            rentPerHead={room.rentPerHead}
            tenantCount={room.maxOccupancy}
          />
        </TabsContent>
        
        <TabsContent value="history" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RoomOccupancyHistory history={room.occupancyHistory} getTenantNames={getTenantNames} />
            <RoomMaintenanceHistory history={room.maintenanceHistory} />
          </div>
        </TabsContent>
      </Tabs>

      <RoomEditDialog 
        open={isEditing} 
        onOpenChange={setIsEditing}
        room={room}
        onSave={handleEditRoom}
      />
    </div>
  );
}
