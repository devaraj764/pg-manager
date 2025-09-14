import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { RoomCard } from "@/components/rooms/RoomCard";
import { MobileRoomCard } from "@/components/rooms/MobileRoomCard";
import { AddRoomDialog } from "@/components/rooms/AddRoomDialog";
import { Building, DoorOpen, Search, Filter, SlidersHorizontal, FileDown, FileUp } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const mockRooms = [
  {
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
    tenants: [
      { id: "1", name: "Rahul Sharma" },
      { id: "2", name: "Priya Patel" },
      { id: "3", name: "Amit Kumar" }
    ]
  },
  {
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
    tenants: [
      { id: "4", name: "Sunita Verma" }
    ]
  },
  {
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
    tenants: [
      { id: "5", name: "Vikram Singh" }
    ]
  },
  {
    id: "203",
    number: "203",
    floor: "2",
    type: "Standard",
    ac: false,
    sharing: "Double",
    maxOccupancy: 2,
    currentOccupancy: 0,
    amenities: ["Wi-Fi", "Attached Bathroom", "Study Table", "Wardrobe"],
    rent: 6000,
    rentFrequency: "Monthly",
    rentPerHead: true,
    status: "Vacant",
    tenants: []
  },
  {
    id: "301",
    number: "301",
    floor: "3",
    type: "Premium",
    ac: true,
    sharing: "Double",
    maxOccupancy: 2,
    currentOccupancy: 0,
    amenities: ["Wi-Fi", "Attached Bathroom", "AC", "Study Table", "Wardrobe", "TV"],
    rent: 9000,
    rentFrequency: "Monthly",
    rentPerHead: true,
    status: "Under Maintenance",
    tenants: []
  }
];

const floors = ["All", ...new Set(mockRooms.map(room => room.floor))];
const roomTypes = ["All", ...new Set(mockRooms.map(room => room.type))];
const sharingTypes = ["All", ...new Set(mockRooms.map(room => room.sharing))];
const statuses = ["All", ...new Set(mockRooms.map(room => room.status))];

export default function Rooms() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [rooms, setRooms] = useState(mockRooms);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterFloor, setFilterFloor] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [filterSharing, setFilterSharing] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filteredRooms, setFilteredRooms] = useState(rooms);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    
    setTimeout(() => {
      let filtered = [...rooms];
      
      if (searchQuery) {
        filtered = filtered.filter(room => 
          room.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
          room.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          room.sharing.toLowerCase().includes(searchQuery.toLowerCase()) ||
          room.tenants?.some(tenant => tenant.name.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      }
      
      if (filterFloor !== "All") {
        filtered = filtered.filter(room => room.floor === filterFloor);
      }
      
      if (filterType !== "All") {
        filtered = filtered.filter(room => room.type === filterType);
      }
      
      if (filterSharing !== "All") {
        filtered = filtered.filter(room => room.sharing === filterSharing);
      }
      
      if (filterStatus !== "All") {
        filtered = filtered.filter(room => room.status === filterStatus);
      }
      
      setFilteredRooms(filtered);
      setIsLoading(false);
    }, 300);
  }, [rooms, searchQuery, filterFloor, filterType, filterSharing, filterStatus]);

  const handleAddRoom = (newRoom: any) => {
    if (rooms.some(room => room.number === newRoom.number)) {
      toast({
        title: "Room Already Exists",
        description: `A room with number ${newRoom.number} already exists.`,
        variant: "destructive"
      });
      return;
    }
    
    setRooms(prev => [...prev, newRoom]);
    
    toast({
      title: "Room Added",
      description: `Room ${newRoom.number} has been added successfully.`,
    });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setFilterFloor("All");
    setFilterType("All");
    setFilterSharing("All");
    setFilterStatus("All");
  };

  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter(room => room.status === "Occupied").length;
  const vacantRooms = rooms.filter(room => room.status === "Vacant").length;
  const partiallyOccupiedRooms = rooms.filter(room => room.status === "Partially Occupied").length;
  const underMaintenanceRooms = rooms.filter(room => room.status === "Under Maintenance").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Room Management</h1>
          <p className="text-muted-foreground">Manage your PG rooms, view occupancy and details</p>
        </div>
        <div className="flex gap-2">
          {!isMobile && (
            <Button variant="outline">
              <FileDown className="mr-2 h-4 w-4" />
              Export
            </Button>
          )}
          <AddRoomDialog onAddRoom={handleAddRoom} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRooms}</div>
            <p className="text-xs text-muted-foreground">All rooms in the property</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Occupied</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{occupiedRooms}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((occupiedRooms / totalRooms) * 100)}% occupancy rate
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Vacant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{vacantRooms}</div>
            <p className="text-xs text-muted-foreground">
              {vacantRooms} rooms available for new tenants
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Other Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">
              {partiallyOccupiedRooms + underMaintenanceRooms}
            </div>
            <p className="text-xs text-muted-foreground">
              {partiallyOccupiedRooms} partially occupied, {underMaintenanceRooms} under maintenance
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search rooms by number, type, or tenant..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="h-10" 
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
          
          {(filterFloor !== "All" || filterType !== "All" || filterSharing !== "All" || filterStatus !== "All") && (
            <Button variant="ghost" size="sm" className="h-10" onClick={resetFilters}>
              Reset Filters
            </Button>
          )}
        </div>
      </div>
      
      {showFilters && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select value={filterFloor} onValueChange={setFilterFloor}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by floor" />
            </SelectTrigger>
            <SelectContent>
              {floors.map(floor => (
                <SelectItem key={floor} value={floor}>{floor === "All" ? "All Floors" : `Floor ${floor}`}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              {roomTypes.map(type => (
                <SelectItem key={type} value={type}>{type === "All" ? "All Types" : type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filterSharing} onValueChange={setFilterSharing}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by sharing" />
            </SelectTrigger>
            <SelectContent>
              {sharingTypes.map(type => (
                <SelectItem key={type} value={type}>{type === "All" ? "All Sharing Types" : `${type} Sharing`}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              {statuses.map(status => (
                <SelectItem key={status} value={status}>{status === "All" ? "All Statuses" : status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {[1, 2, 3, 4, 5, 6].map(n => (
            <div key={n} className="bg-muted animate-pulse h-64 rounded-lg"></div>
          ))}
        </div>
      ) : (
        <>
          {filteredRooms.length > 0 ? (
            <>
              {isMobile ? (
                <div className="flex flex-col mt-4">
                  {filteredRooms.map(room => (
                    <MobileRoomCard
                      key={room.id}
                      id={room.id}
                      number={room.number}
                      floor={room.floor}
                      type={room.type}
                      ac={room.ac}
                      sharing={room.sharing}
                      maxOccupancy={room.maxOccupancy}
                      currentOccupancy={room.currentOccupancy}
                      amenities={room.amenities}
                      rent={room.rent}
                      rentPerHead={room.rentPerHead}
                      status={room.status as any}
                      tenants={room.tenants}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                  {filteredRooms.map(room => (
                    <RoomCard
                      key={room.id}
                      id={room.id}
                      number={room.number}
                      floor={room.floor}
                      type={room.type}
                      ac={room.ac}
                      sharing={room.sharing}
                      maxOccupancy={room.maxOccupancy}
                      currentOccupancy={room.currentOccupancy}
                      amenities={room.amenities}
                      rent={room.rent}
                      rentPerHead={room.rentPerHead}
                      status={room.status as any}
                      tenants={room.tenants}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <DoorOpen className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No Rooms Found</h3>
              <p className="text-muted-foreground">
                {rooms.length > 0 
                  ? "Try adjusting your search or filters to find what you're looking for."
                  : "You haven't added any rooms yet. Click 'Add Room' to get started."}
              </p>
              
              <div className="mt-6">
                {rooms.length > 0 ? (
                  <Button variant="outline" onClick={resetFilters}>
                    Reset Filters
                  </Button>
                ) : (
                  <AddRoomDialog onAddRoom={handleAddRoom} />
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
