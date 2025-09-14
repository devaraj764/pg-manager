
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { RoomEditDialog } from "./RoomEditDialog";

// Empty room template
const emptyRoom = {
  id: "",
  number: "",
  floor: "1",
  type: "Standard",
  ac: false,
  sharing: "Single",
  maxOccupancy: 1,
  currentOccupancy: 0,
  amenities: ["Wi-Fi", "Study Table", "Wardrobe"],
  rent: 5000,
  rentFrequency: "Monthly",
  rentPerHead: true,
  status: "Vacant",
  notes: "",
  maintenanceHistory: [],
  occupancyHistory: []
};

interface AddRoomDialogProps {
  onAddRoom: (room: any) => void;
}

export function AddRoomDialog({ onAddRoom }: AddRoomDialogProps) {
  const [open, setOpen] = useState(false);
  const [room, setRoom] = useState(emptyRoom);

  const handleOpen = (open: boolean) => {
    setOpen(open);
    if (!open) {
      // Reset form when dialog is closed
      setRoom(emptyRoom);
    }
  };

  const handleSubmit = (newRoom: any) => {
    // Generate a unique ID
    const roomWithId = {
      ...newRoom,
      id: newRoom.number, // Use room number as ID for simplicity
      status: newRoom.status || "Vacant" // Ensure status is set
    };
    
    onAddRoom(roomWithId);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Room
        </Button>
      </DialogTrigger>
      
      <RoomEditDialog
        open={open}
        onOpenChange={handleOpen}
        room={room}
        onSave={handleSubmit}
      />
    </Dialog>
  );
}
