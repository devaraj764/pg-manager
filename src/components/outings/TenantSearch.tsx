
import React, { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

// Mock tenant data - in a real app, this would come from an API
const TENANTS = [
  { id: 1, name: "Rahul Sharma", room: "Room 101", image: null },
  { id: 2, name: "Priya Patel", room: "Room 102", image: null },
  { id: 3, name: "Amit Kumar", room: "Room 103", image: null },
  { id: 4, name: "Sunita Verma", room: "Room 201", image: null },
  { id: 5, name: "Vivek Singh", room: "Room 202", image: null },
  { id: 6, name: "Ananya Desai", room: "Room 203", image: null },
  { id: 7, name: "Rajesh Kulkarni", room: "Room 301", image: null },
  { id: 8, name: "Neha Gupta", room: "Room 302", image: null },
  { id: 9, name: "Sanjay Joshi", room: "Room 303", image: null },
  { id: 10, name: "Deepika Shah", room: "Room 401", image: null },
];

export type Tenant = {
  id: number;
  name: string;
  room: string;
  image: string | null;
};

interface TenantSearchProps {
  onSelectTenant: (tenant: Tenant) => void;
  selectedTenant?: Tenant | null;
  className?: string;
}

export default function TenantSearch({ 
  onSelectTenant, 
  selectedTenant = null,
  className
}: TenantSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Tenant[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Filter tenants based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
    } else {
      const filteredTenants = TENANTS.filter(tenant => 
        tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tenant.room.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filteredTenants);
    }
  }, [searchQuery]);

  // Handle tenant selection
  const handleSelectTenant = (tenant: Tenant) => {
    onSelectTenant(tenant);
    setSearchQuery("");
    setShowResults(false);
  };

  // Clear selection
  const handleClearSelection = () => {
    onSelectTenant(null as unknown as Tenant);
    setSearchQuery("");
  };

  return (
    <div className={cn("relative", className)}>
      {selectedTenant ? (
        <div className="flex items-center gap-3 p-3 border rounded-md bg-muted/30">
          <Avatar className="h-10 w-10">
            <AvatarImage src={selectedTenant.image || ""} />
            <AvatarFallback className="bg-primary/10 text-primary">
              {selectedTenant.name.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-medium">{selectedTenant.name}</div>
            <div className="text-sm text-muted-foreground">{selectedTenant.room}</div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleClearSelection}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tenant by name or room number..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
            />
          </div>
          
          {showResults && searchResults.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-background border rounded-md shadow-md">
              <ScrollArea className="max-h-64">
                <div className="p-1">
                  {searchResults.map((tenant) => (
                    <div
                      key={tenant.id}
                      className="flex items-center gap-3 p-2 hover:bg-accent rounded-sm cursor-pointer"
                      onClick={() => handleSelectTenant(tenant)}
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={tenant.image || ""} />
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {tenant.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm">{tenant.name}</div>
                        <div className="text-xs text-muted-foreground">{tenant.room}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </>
      )}
    </div>
  );
}
