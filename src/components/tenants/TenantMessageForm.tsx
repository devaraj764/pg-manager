
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Check, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { DialogFooter } from "@/components/ui/dialog";

type Tenant = {
  id: number;
  name: string;
  email: string;
  property: string;
  unit: string;
  image?: string;
};

type TenantMessageFormProps = {
  tenants: Tenant[];
  selectedIds: number[];
  onSelectIds: (ids: number[]) => void;
  onSubmit: (message: string, selectedIds: number[]) => void;
};

export default function TenantMessageForm({ 
  tenants, 
  selectedIds, 
  onSelectIds, 
  onSubmit 
}: TenantMessageFormProps) {
  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterProperty, setFilterProperty] = useState<string | null>(null);
  
  const properties = Array.from(new Set(tenants.map(t => t.property)));
  
  const filteredTenants = tenants.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.unit.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesProperty = !filterProperty || tenant.property === filterProperty;
    
    return matchesSearch && matchesProperty;
  });
  
  const handleSelectAll = () => {
    if (selectedIds.length === filteredTenants.length) {
      onSelectIds([]);
    } else {
      onSelectIds(filteredTenants.map(t => t.id));
    }
  };

  const handleSelectTenant = (id: number) => {
    if (selectedIds.includes(id)) {
      onSelectIds(selectedIds.filter(tenantId => tenantId !== id));
    } else {
      onSelectIds([...selectedIds, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && selectedIds.length > 0) {
      onSubmit(message, selectedIds);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm">
          {selectedIds.length} tenant{selectedIds.length !== 1 ? "s" : ""} selected
        </div>
        <div className="flex gap-2">
          <Button 
            type="button" 
            variant="outline" 
            size="sm"
            onClick={() => setFilterProperty(null)}
            className={!filterProperty ? "bg-primary/10" : ""}
          >
            All
          </Button>
          {properties.map(property => (
            <Button
              key={property}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setFilterProperty(property)}
              className={filterProperty === property ? "bg-primary/10" : ""}
            >
              {property.split(" ")[0]}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search tenants..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="border rounded-md">
        <div className="p-2 border-b flex items-center">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 mr-2"
            checked={selectedIds.length === filteredTenants.length && filteredTenants.length > 0}
            onChange={handleSelectAll}
          />
          <span className="text-sm font-medium">Select All</span>
        </div>
        
        <ScrollArea className="h-[200px]">
          <div className="p-2 space-y-2">
            {filteredTenants.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">
                No tenants found
              </div>
            ) : (
              filteredTenants.map(tenant => (
                <div 
                  key={tenant.id} 
                  className={`flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-muted/50 ${
                    selectedIds.includes(tenant.id) ? "bg-primary/10" : ""
                  }`}
                  onClick={() => handleSelectTenant(tenant.id)}
                >
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300"
                      checked={selectedIds.includes(tenant.id)}
                      onChange={(e) => e.stopPropagation()}
                    />
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {tenant.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{tenant.name}</p>
                      <p className="text-xs text-muted-foreground">{tenant.property} - {tenant.unit}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
      
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          placeholder="Type your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-[120px]"
          required
        />
      </div>
      
      <DialogFooter>
        <Button 
          type="submit" 
          disabled={!message.trim() || selectedIds.length === 0}
        >
          Send Message
        </Button>
      </DialogFooter>
    </form>
  );
}
