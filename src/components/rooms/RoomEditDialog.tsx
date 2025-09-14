
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CheckIcon, PlusCircle, MinusCircle, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

interface RoomType {
  id: string;
  name: string;
  description?: string;
}

interface RoomEditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  room: any;
  onSave: (updatedRoom: any) => void;
}

export function RoomEditDialog({ open, onOpenChange, room, onSave }: RoomEditDialogProps) {
  const [updatedRoom, setUpdatedRoom] = useState({ ...room });
  const [activeTab, setActiveTab] = useState("general");
  const [newRoomType, setNewRoomType] = useState("");
  const [newAmenity, setNewAmenity] = useState("");
  const [newFloor, setNewFloor] = useState("");
  const [addingCustomAmenity, setAddingCustomAmenity] = useState(false);
  
  // Mock data for room types
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([
    { id: "standard", name: "Standard" },
    { id: "premium", name: "Premium" },
    { id: "deluxe", name: "Deluxe" },
    { id: "executive", name: "Executive" },
    { id: "luxury", name: "Luxury" }
  ]);
  
  // Mock data for floors
  const [floors, setFloors] = useState<string[]>(["1", "2", "3", "4", "5"]);
  
  // Mock data for amenities
  const [allAmenities, setAllAmenities] = useState([
    "Wi-Fi", "Attached Bathroom", "AC", "Study Table", "Wardrobe", "TV", 
    "Mini Fridge", "Power Backup", "Hot Water", "Ceiling Fan", "Balcony",
    "Cleaning Service", "Bed", "Mattress", "Chair", "Reading Lamp"
  ]);
  
  // Reset form when dialog opens/closes
  useEffect(() => {
    if (open) {
      setUpdatedRoom({ ...room });
      setActiveTab("general");
      setNewRoomType("");
      setNewAmenity("");
      setNewFloor("");
      setAddingCustomAmenity(false);
    }
  }, [open, room]);
  
  const handleInputChange = (field: string, value: any) => {
    setUpdatedRoom(prev => ({ ...prev, [field]: value }));
  };
  
  const handleAddRoomType = () => {
    if (newRoomType.trim()) {
      const id = newRoomType.toLowerCase().replace(/\s+/g, '-');
      const newType = { id, name: newRoomType.trim() };
      setRoomTypes(prev => [...prev, newType]);
      handleInputChange("type", newType.name);
      setNewRoomType("");
    }
  };
  
  const handleAddFloor = () => {
    if (newFloor.trim() && !floors.includes(newFloor.trim())) {
      setFloors(prev => [...prev, newFloor.trim()]);
      handleInputChange("floor", newFloor.trim());
      setNewFloor("");
    }
  };
  
  const handleAddAmenity = () => {
    if (newAmenity.trim() && !allAmenities.includes(newAmenity.trim())) {
      const amenity = newAmenity.trim();
      setAllAmenities(prev => [...prev, amenity]);
      
      // Also add to the room's amenities
      setUpdatedRoom(prev => ({
        ...prev,
        amenities: [...prev.amenities, amenity]
      }));
      
      setNewAmenity("");
      setAddingCustomAmenity(false);
    }
  };
  
  const toggleAmenity = (amenity: string) => {
    setUpdatedRoom(prev => {
      const updatedAmenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter((a: string) => a !== amenity)
        : [...prev.amenities, amenity];
        
      return { ...prev, amenities: updatedAmenities };
    });
  };
  
  // Define sharing options
  const sharingOptions = [
    { value: "Single", label: "Single (1 person)" },
    { value: "Double", label: "Double (2 people)" },
    { value: "Triple", label: "Triple (3 people)" },
    { value: "Four", label: "Four (4 people)" },
    { value: "Five", label: "Five (5 people)" },
    { value: "Six", label: "Six (6 people)" },
    { value: "Custom", label: "Custom..." }
  ];
  
  // Define rent frequency options
  const rentFrequencyOptions = [
    { value: "Daily", label: "Daily" },
    { value: "Monthly", label: "Monthly" },
    { value: "Quarterly", label: "Quarterly" },
    { value: "Yearly", label: "Yearly" },
    { value: "Custom", label: "Custom..." }
  ];
  
  // Room status options
  const roomStatusOptions = [
    { value: "Vacant", label: "Vacant" },
    { value: "Occupied", label: "Occupied" },
    { value: "Partially Occupied", label: "Partially Occupied" },
    { value: "Under Maintenance", label: "Under Maintenance" },
    { value: "Reserved", label: "Reserved" }
  ];
  
  const handleSubmit = () => {
    onSave(updatedRoom);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Edit Room {room.number}</DialogTitle>
          <DialogDescription>
            Update room details, amenities, and financial information.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mt-2">
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="sharing">Sharing</TabsTrigger>
            <TabsTrigger value="amenities">Amenities</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
          </TabsList>
          
          <ScrollArea className="h-[60vh] pr-4">
            <TabsContent value="general" className="space-y-4 mt-0">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="number">Room Number</Label>
                  <Input 
                    id="number" 
                    value={updatedRoom.number} 
                    onChange={(e) => handleInputChange("number", e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="floor">Floor</Label>
                  {newFloor !== "" ? (
                    <div className="flex gap-2">
                      <Input 
                        id="newFloor" 
                        value={newFloor}
                        placeholder="Enter new floor"
                        onChange={(e) => setNewFloor(e.target.value)}
                      />
                      <Button type="button" onClick={handleAddFloor} variant="outline" className="shrink-0">
                        Add
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setNewFloor("")}
                        className="shrink-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Select
                        value={updatedRoom.floor}
                        onValueChange={(value) => handleInputChange("floor", value)}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select floor" />
                        </SelectTrigger>
                        <SelectContent>
                          {floors.map(floor => (
                            <SelectItem key={floor} value={floor}>
                              Floor {floor}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setNewFloor("New")}
                        title="Add new floor"
                      >
                        <PlusCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="type">Room Type</Label>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setNewRoomType("")}
                    className="h-7 text-xs"
                  >
                    <PlusCircle className="h-3.5 w-3.5 mr-1" />
                    Add New Type
                  </Button>
                </div>
                
                {newRoomType !== "" ? (
                  <div className="flex gap-2">
                    <Input 
                      id="newRoomType" 
                      value={newRoomType}
                      placeholder="Enter new room type"
                      onChange={(e) => setNewRoomType(e.target.value)}
                    />
                    <Button type="button" onClick={handleAddRoomType} variant="outline" className="shrink-0">
                      Add
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setNewRoomType("")}
                      className="shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Select
                    value={updatedRoom.type}
                    onValueChange={(value) => handleInputChange("type", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select room type" />
                    </SelectTrigger>
                    <SelectContent>
                      {roomTypes.map(type => (
                        <SelectItem key={type.id} value={type.name}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="hasAC" 
                    checked={updatedRoom.ac} 
                    onCheckedChange={(checked) => handleInputChange("ac", checked)}
                  />
                  <Label htmlFor="hasAC">Air Conditioned</Label>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="status">Room Status</Label>
                <Select
                  value={updatedRoom.status}
                  onValueChange={(value) => handleInputChange("status", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomStatusOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea 
                  id="notes" 
                  placeholder="Enter any special notes about this room" 
                  value={updatedRoom.notes || ""}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            </TabsContent>
            
            <TabsContent value="sharing" className="space-y-4 mt-0">
              <div className="space-y-2">
                <Label htmlFor="sharing">Sharing Type</Label>
                <Select
                  value={updatedRoom.sharing}
                  onValueChange={(value) => {
                    handleInputChange("sharing", value);
                    if (value === "Single") handleInputChange("maxOccupancy", 1);
                    else if (value === "Double") handleInputChange("maxOccupancy", 2);
                    else if (value === "Triple") handleInputChange("maxOccupancy", 3);
                    else if (value === "Four") handleInputChange("maxOccupancy", 4);
                    else if (value === "Five") handleInputChange("maxOccupancy", 5);
                    else if (value === "Six") handleInputChange("maxOccupancy", 6);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select sharing type" />
                  </SelectTrigger>
                  <SelectContent>
                    {sharingOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="maxOccupancy">Maximum Occupancy</Label>
                <div className="flex items-center">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="rounded-r-none"
                    onClick={() => {
                      if (updatedRoom.maxOccupancy > 1) {
                        handleInputChange("maxOccupancy", updatedRoom.maxOccupancy - 1);
                      }
                    }}
                  >
                    <MinusCircle className="h-4 w-4" />
                  </Button>
                  <Input
                    id="maxOccupancy"
                    type="number"
                    min="1"
                    value={updatedRoom.maxOccupancy}
                    onChange={(e) => handleInputChange("maxOccupancy", parseInt(e.target.value) || 1)}
                    className="rounded-none text-center"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="rounded-l-none"
                    onClick={() => {
                      handleInputChange("maxOccupancy", updatedRoom.maxOccupancy + 1);
                    }}
                  >
                    <PlusCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="currentOccupancy">Current Occupancy</Label>
                <Input
                  id="currentOccupancy"
                  type="number"
                  min="0"
                  max={updatedRoom.maxOccupancy}
                  value={updatedRoom.currentOccupancy}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 0;
                    handleInputChange("currentOccupancy", Math.min(value, updatedRoom.maxOccupancy));
                  }}
                />
                <p className="text-xs text-muted-foreground">
                  Note: This should not exceed maximum occupancy of {updatedRoom.maxOccupancy}.
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="amenities" className="space-y-4 mt-0">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Available Amenities</Label>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      setAddingCustomAmenity(true);
                      setNewAmenity("");
                    }}
                    className="h-7 text-xs"
                  >
                    <PlusCircle className="h-3.5 w-3.5 mr-1" />
                    Add Custom Amenity
                  </Button>
                </div>
                
                {addingCustomAmenity ? (
                  <div className="flex gap-2">
                    <Input 
                      value={newAmenity}
                      placeholder="Enter new amenity"
                      onChange={(e) => setNewAmenity(e.target.value)}
                    />
                    <Button 
                      type="button" 
                      onClick={handleAddAmenity} 
                      variant="outline" 
                      className="shrink-0"
                    >
                      Add
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setAddingCustomAmenity(false)}
                      className="shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                    {allAmenities.map(amenity => {
                      const isSelected = updatedRoom.amenities.includes(amenity);
                      return (
                        <div
                          key={amenity}
                          className={`flex items-center p-2 border rounded-md cursor-pointer hover:bg-accent/50 ${
                            isSelected ? "border-primary bg-primary/5" : "border-border"
                          }`}
                          onClick={() => toggleAmenity(amenity)}
                        >
                          <Checkbox 
                            checked={isSelected}
                            className="mr-2 h-4 w-4"
                          />
                          <span className="text-sm">{amenity}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              
              <div className="space-y-2 mt-4">
                <Label>Selected Amenities</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {updatedRoom.amenities.length > 0 ? (
                    updatedRoom.amenities.map((amenity: string) => (
                      <Badge 
                        key={amenity} 
                        variant="secondary"
                        className="pl-2 pr-1 py-1 flex items-center gap-1"
                      >
                        {amenity}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleAmenity(amenity)}
                          className="h-4 w-4 p-0 ml-1 hover:bg-destructive/20 rounded-full"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      No amenities selected yet
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="financial" className="space-y-4 mt-0">
              <div className="space-y-2">
                <Label htmlFor="rent">Rent Amount (₹)</Label>
                <Input
                  id="rent"
                  type="number"
                  min="0"
                  value={updatedRoom.rent}
                  onChange={(e) => handleInputChange("rent", parseInt(e.target.value) || 0)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="rentFrequency">Rent Frequency</Label>
                <Select
                  value={updatedRoom.rentFrequency}
                  onValueChange={(value) => handleInputChange("rentFrequency", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    {rentFrequencyOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="rentPerHead" 
                    checked={updatedRoom.rentPerHead} 
                    onCheckedChange={(checked) => handleInputChange("rentPerHead", checked)}
                  />
                  <Label htmlFor="rentPerHead">Charge Rent Per Person</Label>
                </div>
                <p className="text-xs text-muted-foreground">
                  {updatedRoom.rentPerHead
                    ? `Each tenant will be charged ₹${updatedRoom.rent.toLocaleString('en-IN')} individually.`
                    : `Total room rent is ₹${updatedRoom.rent.toLocaleString('en-IN')} regardless of occupancy.`}
                </p>
              </div>
              
              <Separator className="my-4" />
              
              <div className="rounded-md bg-muted p-4">
                <div className="text-sm font-medium mb-2">Financial Summary</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Rate:</span>
                    <span>₹{updatedRoom.rent.toLocaleString('en-IN')} {updatedRoom.rentPerHead ? "per person" : "total"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frequency:</span>
                    <span>{updatedRoom.rentFrequency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Maximum Potential Revenue ({updatedRoom.rentFrequency}):</span>
                    <span>
                      ₹{(updatedRoom.rentPerHead 
                          ? updatedRoom.rent * updatedRoom.maxOccupancy 
                          : updatedRoom.rent).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
        
        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
