
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BedDouble, Trash2, Plus } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

interface AddRoomsStepProps {
  propertyData: {
    name: string;
    totalRooms: number;
  };
  roomsData: any[];
  onChange: (data: any[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function AddRoomsStep({
  propertyData,
  roomsData,
  onChange,
  onNext,
  onBack
}: AddRoomsStepProps) {
  const [roomType, setRoomType] = useState("single");
  const [roomNumber, setRoomNumber] = useState("");
  const [floor, setFloor] = useState("1");
  const [capacity, setCapacity] = useState(1);
  const [rentAmount, setRentAmount] = useState(5000);
  
  // Initialize with some rooms if none exist
  React.useEffect(() => {
    if (roomsData.length === 0) {
      // Create initial room data based on total rooms
      const initialRooms = Array.from({ length: propertyData.totalRooms }).map((_, i) => {
        const roomNum = (i + 1).toString().padStart(2, '0');
        return {
          id: i + 1,
          roomNumber: `${roomNum}`,
          floor: "1",
          type: i % 3 === 0 ? "double" : "single",
          capacity: i % 3 === 0 ? 2 : 1,
          rentAmount: i % 3 === 0 ? 8000 : 5000,
          occupied: false
        };
      });
      onChange(initialRooms);
    }
  }, [propertyData.totalRooms, roomsData.length, onChange]);

  const handleAddRoom = () => {
    if (!roomNumber) return;
    
    const newRoom = {
      id: roomsData.length + 1,
      roomNumber,
      floor,
      type: roomType,
      capacity,
      rentAmount,
      occupied: false
    };
    
    onChange([...roomsData, newRoom]);
    
    // Reset form
    setRoomNumber("");
    setRoomType("single");
    setFloor("1");
    setCapacity(1);
    setRentAmount(5000);
  };
  
  const handleDeleteRoom = (id: number) => {
    onChange(roomsData.filter(room => room.id !== id));
  };
  
  const handleContinue = () => {
    // Ensure we have rooms before continuing
    if (roomsData.length === 0) {
      // Create at least one default room
      onChange([{
        id: 1,
        roomNumber: "101",
        floor: "1",
        type: "single",
        capacity: 1,
        rentAmount: 5000,
        occupied: false
      }]);
    }
    
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Add Rooms</h2>
        <p className="text-muted-foreground">
          Set up the rooms in your property. We've created some default rooms based on your total room count.
          You can edit these or add more rooms.
        </p>
      </div>
      
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <Label htmlFor="roomNumber">Room Number/Name</Label>
              <Input 
                id="roomNumber" 
                placeholder="e.g. 101, A1, etc."
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="floor">Floor</Label>
              <Select 
                value={floor}
                onValueChange={setFloor}
              >
                <SelectTrigger id="floor">
                  <SelectValue placeholder="Select Floor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Ground Floor</SelectItem>
                  <SelectItem value="1">First Floor</SelectItem>
                  <SelectItem value="2">Second Floor</SelectItem>
                  <SelectItem value="3">Third Floor</SelectItem>
                  <SelectItem value="4">Fourth Floor</SelectItem>
                  <SelectItem value="5">Fifth Floor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="type">Room Type</Label>
              <Select 
                value={roomType}
                onValueChange={(value) => {
                  setRoomType(value);
                  setCapacity(value === "single" ? 1 : value === "double" ? 2 : 3);
                }}
              >
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="double">Double</SelectItem>
                  <SelectItem value="triple">Triple</SelectItem>
                  <SelectItem value="dormitory">Dormitory</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="capacity">Capacity</Label>
              <Input 
                id="capacity" 
                type="number"
                min={1}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
              />
            </div>
            
            <div>
              <Label htmlFor="rent">Monthly Rent (₹)</Label>
              <Input 
                id="rent" 
                type="number"
                min={0}
                value={rentAmount}
                onChange={(e) => setRentAmount(Number(e.target.value))}
              />
            </div>
            
            <div className="flex items-end">
              <Button onClick={handleAddRoom} className="w-full">
                <Plus className="mr-2 h-4 w-4" />
                Add Room
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div>
        <h3 className="text-lg font-medium mb-4">Room List ({roomsData.length} rooms)</h3>
        
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Room #</TableHead>
                <TableHead>Floor</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Rent (₹)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roomsData.length > 0 ? (
                roomsData.map((room) => (
                  <TableRow key={room.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <BedDouble className="mr-2 h-4 w-4 text-muted-foreground" />
                        {room.roomNumber}
                      </div>
                    </TableCell>
                    <TableCell>{room.floor === "0" ? "Ground" : `${room.floor}${room.floor === "1" ? "st" : room.floor === "2" ? "nd" : room.floor === "3" ? "rd" : "th"}`}</TableCell>
                    <TableCell className="capitalize">{room.type}</TableCell>
                    <TableCell>{room.capacity}</TableCell>
                    <TableCell>{room.rentAmount.toLocaleString('en-IN')}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteRoom(room.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                    No rooms added yet
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      
      <div className="flex justify-end gap-3 pt-4">
        <Button 
          type="button"
          variant="outline"
          onClick={onBack}
        >
          Back
        </Button>
        <Button onClick={handleContinue}>
          Continue
        </Button>
      </div>
    </div>
  );
}
