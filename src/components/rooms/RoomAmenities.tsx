
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wifi, AirVent, PanelTop, PlugZap, ShowerHead, MonitorSmartphone, Snowflake, Coffee, Armchair, PencilRuler, Router, Bed, LampFloor, Lock } from "lucide-react";

interface RoomAmenitiesProps {
  amenities: string[];
}

export function RoomAmenities({ amenities }: RoomAmenitiesProps) {
  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "ac":
      case "air conditioner":
        return <AirVent className="h-5 w-5" />;
      case "wifi":
      case "wi-fi":
        return <Wifi className="h-5 w-5" />;
      case "attached bathroom":
      case "bathroom":
        return <ShowerHead className="h-5 w-5" />;
      case "ceiling fan":
      case "fan":
        return <PanelTop className="h-5 w-5" />;
      case "power outlet":
      case "power backup":
        return <PlugZap className="h-5 w-5" />;
      case "tv":
      case "television":
        return <MonitorSmartphone className="h-5 w-5" />;
      case "refrigerator":
      case "mini fridge":
      case "fridge":
        return <Snowflake className="h-5 w-5" />; // Using Snowflake instead of Fridge
      case "temperature control":
      case "heater":
        return <Snowflake className="h-5 w-5" />;
      case "coffee maker":
      case "kettle":
        return <Coffee className="h-5 w-5" />;
      case "sofa":
      case "chair":
      case "seating":
        return <Armchair className="h-5 w-5" />;
      case "study table":
      case "desk":
      case "study desk":
        return <PencilRuler className="h-5 w-5" />;
      case "broadband":
      case "internet":
      case "lan":
        return <Router className="h-5 w-5" />;
      case "bed":
      case "mattress":
        return <Bed className="h-5 w-5" />;
      case "lamp":
      case "lighting":
        return <LampFloor className="h-5 w-5" />;
      case "security":
      case "lock":
        return <Lock className="h-5 w-5" />;
      default:
        return null;
    }
  };

  // Group amenities by category
  const categories = {
    "Basic Amenities": [
      "Bed", "Mattress", "Wardrobe", "Study Table", "Chair", "Ceiling Fan"
    ],
    "Comfort & Convenience": [
      "AC", "Air Conditioner", "Heater", "Temperature Control", "TV", "Television", "Refrigerator", "Mini Fridge", "Fridge", "Sofa", "Seating", "Lamp", "Lighting"
    ],
    "Bathroom & Sanitation": [
      "Attached Bathroom", "Bathroom", "Shower", "Geyser", "Water Heater"
    ],
    "Connectivity": [
      "WiFi", "Wi-Fi", "Broadband", "Internet", "LAN", "Power Outlet", "Power Backup"
    ],
    "Security": [
      "Security", "Lock", "CCTV", "Biometric Access"
    ]
  };

  // Categorize amenities
  const categorizedAmenities: Record<string, string[]> = {};
  
  for (const [category, categoryAmenities] of Object.entries(categories)) {
    const matchingAmenities = amenities.filter(amenity => 
      categoryAmenities.some(catAmenity => 
        amenity.toLowerCase() === catAmenity.toLowerCase()
      )
    );
    
    if (matchingAmenities.length > 0) {
      categorizedAmenities[category] = matchingAmenities;
    }
  }
  
  // Add uncategorized amenities
  const allCategoryAmenities = Object.values(categories).flat().map(a => a.toLowerCase());
  const uncategorizedAmenities = amenities.filter(
    amenity => !allCategoryAmenities.includes(amenity.toLowerCase())
  );
  
  if (uncategorizedAmenities.length > 0) {
    categorizedAmenities["Other Amenities"] = uncategorizedAmenities;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Room Amenities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(categorizedAmenities).map(([category, categoryAmenities]) => (
            <div key={category} className="space-y-3">
              <h3 className="font-medium text-sm">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {categoryAmenities.map(amenity => (
                  <Badge key={amenity} variant="outline" className="py-1.5 flex items-center gap-1.5 bg-primary/5">
                    {getAmenityIcon(amenity)}
                    <span>{amenity}</span>
                  </Badge>
                ))}
              </div>
            </div>
          ))}
          
          {Object.keys(categorizedAmenities).length === 0 && (
            <div className="col-span-full text-center py-6 text-muted-foreground">
              No amenities specified for this room.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
