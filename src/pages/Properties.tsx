
import { useState } from "react";
import { Building2, Plus, ChevronRight, ArrowRight, X, Check, Edit, CreditCard, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const properties = [
  {
    id: 1,
    name: "Green Park PG",
    type: "PG",
    address: "22, Green Park Extension, New Delhi",
    units: 30,
    occupied: 24,
    manager: "Vikram Singh",
    status: "Active",
    description: "A premium PG accommodation located in the heart of South Delhi, offering fully furnished rooms with modern amenities.",
    amenities: ["Wi-Fi", "Power Backup", "AC", "Housekeeping", "Security", "Meals"],
    contactNumber: "+91 9876543210",
    email: "greenpark@example.com",
    rentalIncome: 345000,
    expenses: 120000
  },
  {
    id: 2,
    name: "Vasant Vihar Apartments",
    type: "Apartment",
    address: "Block C, Vasant Vihar, New Delhi",
    units: 20,
    occupied: 18,
    manager: "Neha Kapoor",
    status: "Active",
    description: "Luxury apartments in an upscale neighborhood with 24/7 security and premium facilities.",
    amenities: ["Swimming Pool", "Gym", "Parking", "Garden", "Children's Play Area", "Clubhouse"],
    contactNumber: "+91 9876543211",
    email: "vasantvihar@example.com",
    rentalIncome: 520000,
    expenses: 150000
  },
  {
    id: 3,
    name: "Mayur Enclave",
    type: "PG",
    address: "45, Mayur Vihar Phase 1, Delhi",
    units: 16,
    occupied: 12,
    manager: "Rajesh Kumar",
    status: "Active",
    description: "Comfortable and affordable PG accommodation for working professionals and students.",
    amenities: ["Wi-Fi", "AC", "Meals", "Study Room", "TV Room"],
    contactNumber: "+91 9876543212",
    email: "mayurenclave@example.com",
    rentalIncome: 172000,
    expenses: 80000
  },
  {
    id: 4,
    name: "Rohini Heights",
    type: "Apartment",
    address: "Sector 9, Rohini, Delhi",
    units: 40,
    occupied: 30,
    manager: "Ananya Gupta",
    status: "Active",
    description: "Modern apartment complex with spacious flats and excellent connectivity to Metro.",
    amenities: ["Gym", "Parking", "Security", "Power Backup", "Community Hall"],
    contactNumber: "+91 9876543213",
    email: "rohiniheights@example.com",
    rentalIncome: 625000,
    expenses: 220000
  },
  {
    id: 5,
    name: "Malviya Nagar PG",
    type: "PG",
    address: "32, Malviya Nagar, New Delhi",
    units: 20,
    occupied: 15,
    manager: "Ravi Sharma",
    status: "Active",
    description: "Well-maintained PG in a prime location with excellent facilities for students and professionals.",
    amenities: ["Wi-Fi", "AC", "Meals", "Laundry", "Housekeeping"],
    contactNumber: "+91 9876543214",
    email: "malviyanagar@example.com",
    rentalIncome: 195000,
    expenses: 90000
  },
];

const units = [
  {
    id: 1,
    propertyId: 1,
    number: "Room 101",
    type: "Single Room",
    floor: "1st Floor",
    rent: 12000,
    status: "Occupied",
    tenant: "Rahul Sharma",
    area: "120 sq ft",
    description: "Well-ventilated single room with modern furnishings.",
    amenities: ["AC", "Attached Bathroom", "Single Bed"]
  },
  {
    id: 2,
    propertyId: 1,
    number: "Room 102",
    type: "Double Room",
    floor: "1st Floor",
    rent: 18000,
    status: "Vacant",
    tenant: null,
    area: "180 sq ft",
    description: "Spacious double room with twin beds and study area.",
    amenities: ["AC", "Attached Bathroom", "Twin Beds", "Study Table"]
  },
  {
    id: 3,
    propertyId: 2,
    number: "Flat 201",
    type: "2BHK",
    floor: "2nd Floor",
    rent: 28000,
    status: "Occupied",
    tenant: "Anjali Joshi",
    area: "950 sq ft",
    description: "Spacious 2BHK apartment with modern amenities and good view.",
    amenities: ["AC", "Modular Kitchen", "Balcony", "Parking"]
  },
  {
    id: 4,
    propertyId: 1,
    number: "Room 201",
    type: "Single Room",
    floor: "2nd Floor",
    rent: 13000,
    status: "Occupied",
    tenant: "Priya Singh",
    area: "125 sq ft",
    description: "Premium corner room with extra ventilation.",
    amenities: ["AC", "Attached Bathroom", "Single Bed", "Work Desk"]
  },
  {
    id: 5,
    propertyId: 2,
    number: "Flat 302",
    type: "3BHK",
    floor: "3rd Floor",
    rent: 35000,
    status: "Vacant",
    tenant: null,
    area: "1250 sq ft",
    description: "Luxurious 3BHK apartment with premium finishes.",
    amenities: ["AC", "Modular Kitchen", "Balcony", "Parking", "Power Backup"]
  }
];

const maintenanceRequests = [
  {
    id: 1,
    propertyId: 1,
    title: "Water leakage in bathroom",
    description: "Water is leaking from the bathroom ceiling in Room 103, possibly from the unit above.",
    type: "Plumbing",
    unit: "Room 103",
    status: "In Progress",
    priority: "High",
    date: "01 Apr 2025",
    assignedTo: "Ramesh (Plumber)"
  },
  {
    id: 2,
    propertyId: 2,
    title: "Electrical socket not working",
    description: "The socket near the kitchen counter has stopped working in Flat 201.",
    type: "Electrical",
    unit: "Flat 201",
    status: "Pending",
    priority: "Medium",
    date: "31 Mar 2025",
    assignedTo: null
  },
  {
    id: 3,
    propertyId: 1,
    title: "AC not cooling properly",
    description: "The AC in Room 205 is not cooling properly. Might need servicing.",
    type: "HVAC",
    unit: "Room 205",
    status: "Completed",
    priority: "Medium",
    date: "29 Mar 2025",
    assignedTo: "Suresh (HVAC Technician)"
  }
];

const financialTransactions = [
  {
    id: 1,
    propertyId: 1,
    type: "Income",
    category: "Rent",
    amount: 345000,
    date: "01 Apr 2025",
    description: "Monthly rental income from 24 occupied units",
  },
  {
    id: 2,
    propertyId: 1,
    type: "Expense",
    category: "Utilities",
    amount: 45000,
    date: "05 Apr 2025",
    description: "Electricity and water bills",
  },
  {
    id: 3,
    propertyId: 1,
    type: "Expense",
    category: "Maintenance",
    amount: 35000,
    date: "10 Apr 2025",
    description: "Regular maintenance and repairs",
  },
  {
    id: 4,
    propertyId: 1,
    type: "Expense",
    category: "Staff Salary",
    amount: 40000,
    date: "28 Apr 2025",
    description: "Salaries for security, housekeeping staff",
  },
  {
    id: 5,
    propertyId: 2,
    type: "Income",
    category: "Rent",
    amount: 520000,
    date: "01 Apr 2025",
    description: "Monthly rental income from 18 occupied units",
  },
  {
    id: 6,
    propertyId: 2,
    type: "Expense",
    category: "Utilities",
    amount: 60000,
    date: "05 Apr 2025",
    description: "Electricity and water bills",
  }
];

export default function Properties() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isAddUnitDialogOpen, setIsAddUnitDialogOpen] = useState(false);
  const [isDetailedFinanceDialogOpen, setIsDetailedFinanceDialogOpen] = useState(false);
  const [isMaintenanceHistoryDialogOpen, setIsMaintenanceHistoryDialogOpen] = useState(false);
  const [isAddMaintenanceDialogOpen, setIsAddMaintenanceDialogOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [activeTab, setActiveTab] = useState("details");
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Property Added",
      description: "New property has been successfully added to the system.",
      variant: "default",
    });
    setIsAddDialogOpen(false);
  };

  const handleEditProperty = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Property Updated",
      description: "Property details have been successfully updated.",
      variant: "default",
    });
    setIsEditDialogOpen(false);
  };

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Unit Added",
      description: `New unit has been successfully added to ${selectedProperty?.name}.`,
      variant: "default",
    });
    setIsAddUnitDialogOpen(false);
  };

  const handleAddMaintenanceRequest = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Maintenance Request Added",
      description: "New maintenance request has been submitted successfully.",
      variant: "default",
    });
    setIsAddMaintenanceDialogOpen(false);
  };

  const handleViewDetails = (property: typeof properties[0]) => {
    setSelectedProperty(property);
    setIsViewDialogOpen(true);
  };

  const handleEditPropertyClick = () => {
    setIsViewDialogOpen(false);
    setSelectedProperty(selectedProperty);
    setIsEditDialogOpen(true);
  };

  const handleViewAllUnits = () => {
    setIsViewDialogOpen(false);
    navigate("/units", { state: { propertyFilter: selectedProperty?.id } });
  };

  const propertyUnits = selectedProperty ? units.filter(unit => unit.propertyId === selectedProperty.id) : [];
  const propertyMaintenanceRequests = selectedProperty ? maintenanceRequests.filter(req => req.propertyId === selectedProperty.id) : [];
  const propertyFinances = selectedProperty ? financialTransactions.filter(trans => trans.propertyId === selectedProperty.id) : [];

  const floorGroups = propertyUnits.reduce((groups: Record<string, typeof units>, unit) => {
    const floor = unit.floor;
    if (!groups[floor]) {
      groups[floor] = [];
    }
    groups[floor].push(unit);
    return groups;
  }, {});

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
          <p className="text-muted-foreground">
            Manage your PG and apartment buildings.
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Property
        </Button>
      </div>
      
      <div className="grid gap-6">
        {properties.map((property) => (
          <Card key={property.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-5 gap-4">
                <div className="md:col-span-2 flex items-center p-6">
                  <div className="mr-4 p-3 rounded-full bg-primary/10">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-lg truncate">{property.name}</h3>
                    <Badge variant="outline" className="mt-1">{property.type}</Badge>
                    <p className="text-sm text-muted-foreground mt-1 truncate">{property.address}</p>
                  </div>
                </div>
                <div className="border-t md:border-t-0 md:border-l border-border p-6 flex flex-col justify-center">
                  <p className="text-sm text-muted-foreground">Units</p>
                  <p className="font-medium">{property.units} ({property.occupied} occupied)</p>
                  <div className="w-full bg-muted rounded-full h-2 mt-2">
                    <div 
                      className="bg-primary rounded-full h-2" 
                      style={{ width: `${(property.occupied / property.units) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="border-t md:border-t-0 md:border-l border-border p-6 flex flex-col justify-center">
                  <p className="text-sm text-muted-foreground">Manager</p>
                  <p className="font-medium truncate">{property.manager}</p>
                </div>
                <div className="border-t md:border-t-0 md:border-l border-border p-6 flex items-center justify-between">
                  <Badge variant={property.status === "Active" ? "default" : "secondary"}>
                    {property.status}
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleViewDetails(property)}
                    className="flex items-center"
                  >
                    View Details
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Property Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add New Property</DialogTitle>
            <DialogDescription>
              Fill in the details to add a new property to your management system.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddProperty}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="name">Property Name</Label>
                  <Input id="name" placeholder="Enter property name" required />
                </div>
                <div>
                  <Label htmlFor="type">Property Type</Label>
                  <Select defaultValue="PG">
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PG">PG</SelectItem>
                      <SelectItem value="Apartment">Apartment</SelectItem>
                      <SelectItem value="Villa">Villa</SelectItem>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="units">Total Units</Label>
                  <Input id="units" type="number" min="1" placeholder="Number of units" required />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea id="address" placeholder="Full property address" required />
                </div>
                <div>
                  <Label htmlFor="manager">Manager Name</Label>
                  <Input id="manager" placeholder="Property manager" required />
                </div>
                <div>
                  <Label htmlFor="contact">Contact Number</Label>
                  <Input id="contact" placeholder="+91 XXXXX XXXXX" required />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="contact@example.com" required />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Property description" rows={3} />
                </div>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save Property</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Property Dialog */}
      {selectedProperty && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Edit Property</DialogTitle>
              <DialogDescription>
                Update the details of {selectedProperty.name}.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleEditProperty}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <Label htmlFor="editName">Property Name</Label>
                    <Input id="editName" defaultValue={selectedProperty.name} required />
                  </div>
                  <div>
                    <Label htmlFor="editType">Property Type</Label>
                    <Select defaultValue={selectedProperty.type}>
                      <SelectTrigger id="editType">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PG">PG</SelectItem>
                        <SelectItem value="Apartment">Apartment</SelectItem>
                        <SelectItem value="Villa">Villa</SelectItem>
                        <SelectItem value="Commercial">Commercial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="editUnits">Total Units</Label>
                    <Input id="editUnits" type="number" min="1" defaultValue={selectedProperty.units.toString()} required />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="editAddress">Address</Label>
                    <Textarea id="editAddress" defaultValue={selectedProperty.address} required />
                  </div>
                  <div>
                    <Label htmlFor="editManager">Manager Name</Label>
                    <Input id="editManager" defaultValue={selectedProperty.manager} required />
                  </div>
                  <div>
                    <Label htmlFor="editContact">Contact Number</Label>
                    <Input id="editContact" defaultValue={selectedProperty.contactNumber} required />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="editEmail">Email</Label>
                    <Input id="editEmail" type="email" defaultValue={selectedProperty.email} required />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="editDescription">Description</Label>
                    <Textarea id="editDescription" defaultValue={selectedProperty.description} rows={3} />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Update Property</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* View Property Details Dialog */}
      {selectedProperty && (
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-auto">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Building2 className="h-6 w-6" />
                <DialogTitle>{selectedProperty.name}</DialogTitle>
              </div>
              <Badge className="w-fit mt-2">{selectedProperty.type}</Badge>
            </DialogHeader>
            
            <Tabs defaultValue="details" className="mt-4" onValueChange={setActiveTab} value={activeTab}>
              <TabsList className="grid grid-cols-4 mb-4">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="units">Units</TabsTrigger>
                <TabsTrigger value="finances">Finances</TabsTrigger>
                <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Basic Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-muted-foreground">Address</p>
                          <p>{selectedProperty.address}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Manager</p>
                          <p>{selectedProperty.manager}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Contact</p>
                          <p>{selectedProperty.contactNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p>{selectedProperty.email}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{selectedProperty.description}</p>
                    </CardContent>
                  </Card>
                </div>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Amenities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.amenities.map((amenity, index) => (
                        <Badge key={index} variant="outline" className="px-3 py-1">
                          <Check className="w-3 h-3 mr-1" /> {amenity}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="units">
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base">Units Overview</CardTitle>
                      <Button size="sm" onClick={() => setIsAddUnitDialogOpen(true)}>
                        <Plus className="w-3 h-3 mr-1" /> Add Unit
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-4 p-4 border rounded-md">
                        <div className="bg-primary/10 p-3 rounded-full">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Total Units</p>
                          <p className="text-2xl font-bold">{selectedProperty.units}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 border rounded-md">
                        <div className="bg-green-500/10 p-3 rounded-full">
                          <Check className="h-5 w-5 text-green-500" />
                        </div>
                        <div>
                          <p className="font-medium">Occupied</p>
                          <p className="text-2xl font-bold">{selectedProperty.occupied}</p>
                        </div>
                      </div>
                    </div>
                    
                    {Object.keys(floorGroups).length > 0 ? (
                      <div className="mt-6 space-y-6">
                        {Object.keys(floorGroups).sort().map((floor) => (
                          <div key={floor} className="border rounded-md p-4">
                            <h3 className="font-medium mb-3">{floor}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {floorGroups[floor].map(unit => (
                                <div key={unit.id} className="flex justify-between items-center border p-3 rounded-md">
                                  <div>
                                    <p className="font-medium">{unit.number}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                      <Badge variant={unit.status === "Occupied" ? "default" : "secondary"} className={unit.status === "Occupied" ? "bg-green-500" : ""}>
                                        {unit.status}
                                      </Badge>
                                      <span className="text-sm text-muted-foreground">{unit.type}</span>
                                    </div>
                                  </div>
                                  <Button variant="ghost" size="sm">View</Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground mt-4">
                        <p>No units added to this property yet.</p>
                      </div>
                    )}
                    
                    <div className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" onClick={handleViewAllUnits}>
                        View All Units <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="finances">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Financial Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-md">
                        <p className="text-sm text-muted-foreground">Monthly Rental Income</p>
                        <p className="text-2xl font-bold">₹{selectedProperty.rentalIncome.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="p-4 border rounded-md">
                        <p className="text-sm text-muted-foreground">Monthly Expenses</p>
                        <p className="text-2xl font-bold">₹{selectedProperty.expenses.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" onClick={() => setIsDetailedFinanceDialogOpen(true)}>
                        View Detailed Finances <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="maintenance">
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base">Maintenance Requests</CardTitle>
                      <Button size="sm" onClick={() => setIsAddMaintenanceDialogOpen(true)}>
                        <Plus className="w-3 h-3 mr-1" /> New Request
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {propertyMaintenanceRequests.length > 0 ? (
                      <div className="space-y-4">
                        {propertyMaintenanceRequests.slice(0, 2).map(request => (
                          <div key={request.id} className="border rounded-md p-4 flex justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <Badge variant={
                                  request.status === "In Progress" ? "secondary" : 
                                  request.status === "Completed" ? "outline" : "default"
                                }>
                                  {request.status}
                                </Badge>
                                <Badge variant="outline">{request.priority}</Badge>
                              </div>
                              <p className="font-medium mt-2">{request.title}</p>
                              <p className="text-sm text-muted-foreground">{request.unit} • {request.date}</p>
                            </div>
                            <Button variant="ghost" size="sm">Details</Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>No active maintenance requests for this property.</p>
                      </div>
                    )}
                    
                    <Button 
                      variant="outline" 
                      className="mt-4 w-full" 
                      onClick={() => setIsMaintenanceHistoryDialogOpen(true)}
                    >
                      View Maintenance History
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Close</Button>
              </DialogClose>
              <Button onClick={handleEditPropertyClick}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Property
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Add Unit Dialog */}
      {selectedProperty && (
        <Dialog open={isAddUnitDialogOpen} onOpenChange={setIsAddUnitDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Unit to {selectedProperty.name}</DialogTitle>
              <DialogDescription>
                Fill in the details to add a new unit to this property.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddUnit}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="unitNumber">Unit Number</Label>
                    <Input id="unitNumber" placeholder="Room 101" required />
                  </div>
                  <div>
                    <Label htmlFor="unitType">Unit Type</Label>
                    <Select defaultValue="Single Room">
                      <SelectTrigger id="unitType">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Single Room">Single Room</SelectItem>
                        <SelectItem value="Double Room">Double Room</SelectItem>
                        <SelectItem value="1BHK">1BHK</SelectItem>
                        <SelectItem value="2BHK">2BHK</SelectItem>
                        <SelectItem value="3BHK">3BHK</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="floor">Floor</Label>
                    <Select defaultValue="1st Floor">
                      <SelectTrigger id="floor">
                        <SelectValue placeholder="Select floor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ground Floor">Ground Floor</SelectItem>
                        <SelectItem value="1st Floor">1st Floor</SelectItem>
                        <SelectItem value="2nd Floor">2nd Floor</SelectItem>
                        <SelectItem value="3rd Floor">3rd Floor</SelectItem>
                        <SelectItem value="4th Floor">4th Floor</SelectItem>
                        <SelectItem value="5th Floor">5th Floor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="unitStatus">Status</Label>
                    <Select defaultValue="Vacant">
                      <SelectTrigger id="unitStatus">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Vacant">Vacant</SelectItem>
                        <SelectItem value="Occupied">Occupied</SelectItem>
                        <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="rent">Monthly Rent (₹)</Label>
                    <Input id="rent" type="number" min="0" placeholder="15000" required />
                  </div>
                  <div>
                    <Label htmlFor="area">Area</Label>
                    <Input id="area" placeholder="150 sq ft" />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Unit description" rows={2} />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="amenities">Amenities</Label>
                    <Input id="amenities" placeholder="AC, Attached Bathroom, etc." />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Save Unit</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Detailed Finances Dialog */}
      {selectedProperty && (
        <Dialog open={isDetailedFinanceDialogOpen} onOpenChange={setIsDetailedFinanceDialogOpen}>
          <DialogContent className="sm:max-w-[800px]">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="h-6 w-6" />
                <DialogTitle>{selectedProperty.name} - Financial Details</DialogTitle>
              </div>
            </DialogHeader>
            
            <div className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Monthly Income
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{selectedProperty.rentalIncome.toLocaleString('en-IN')}</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Monthly Expenses
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{selectedProperty.expenses.toLocaleString('en-IN')}</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Net Profit
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{(selectedProperty.rentalIncome - selectedProperty.expenses).toLocaleString('en-IN')}</div>
                  </CardContent>
                </Card>
              </div>
              
              <h3 className="text-lg font-medium mb-4">Transactions</h3>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {propertyFinances.map((finance) => (
                      <TableRow key={finance.id}>
                        <TableCell>{finance.date}</TableCell>
                        <TableCell>
                          <Badge variant={finance.type === "Income" ? "default" : "outline"}>
                            {finance.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{finance.category}</TableCell>
                        <TableCell className="text-right font-medium">
                          <span className={finance.type === "Income" ? "text-green-600" : "text-orange-600"}>
                            {finance.type === "Income" ? "+" : "-"}₹{finance.amount.toLocaleString('en-IN')}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setIsDetailedFinanceDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Maintenance History Dialog */}
      {selectedProperty && (
        <Dialog open={isMaintenanceHistoryDialogOpen} onOpenChange={setIsMaintenanceHistoryDialogOpen}>
          <DialogContent className="sm:max-w-[800px]">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Wrench className="h-6 w-6" />
                <DialogTitle>{selectedProperty.name} - Maintenance History</DialogTitle>
              </div>
            </DialogHeader>
            
            <div className="mt-4">
              {propertyMaintenanceRequests.length > 0 ? (
                <div className="space-y-4">
                  {propertyMaintenanceRequests.map(request => (
                    <Card key={request.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="p-4 border-b">
                          <div className="flex justify-between">
                            <h3 className="font-medium">{request.title}</h3>
                            <Badge variant={
                              request.status === "In Progress" ? "secondary" : 
                              request.status === "Completed" ? "outline" : "default"
                            } className={
                              request.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""
                            }>
                              {request.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{request.unit} • {request.date}</p>
                        </div>
                        <div className="p-4">
                          <p className="text-sm mb-3">{request.description}</p>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Type</p>
                              <p>{request.type}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Priority</p>
                              <p className={
                                request.priority === "High" ? "text-red-500" : 
                                request.priority === "Medium" ? "text-orange-500" : "text-green-500"
                              }>{request.priority}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Assigned To</p>
                              <p>{request.assignedTo || "Not assigned"}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No maintenance history found for this property.</p>
                </div>
              )}
            </div>
            
            <DialogFooter className="mt-4">
              <Button onClick={() => setIsAddMaintenanceDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                New Request
              </Button>
              <Button variant="outline" onClick={() => setIsMaintenanceHistoryDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Add Maintenance Request Dialog */}
      {selectedProperty && (
        <Dialog open={isAddMaintenanceDialogOpen} onOpenChange={setIsAddMaintenanceDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>New Maintenance Request</DialogTitle>
              <DialogDescription>
                Submit a new maintenance request for {selectedProperty.name}.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddMaintenanceRequest}>
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="maintenanceTitle">Title</Label>
                  <Input id="maintenanceTitle" placeholder="Brief description of the issue" required />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="maintenanceUnit">Unit</Label>
                    <Select>
                      <SelectTrigger id="maintenanceUnit">
                        <SelectValue placeholder="Select a unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="common">Common Area</SelectItem>
                        {propertyUnits.map(unit => (
                          <SelectItem key={unit.id} value={unit.number}>{unit.number}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="maintenanceType">Type</Label>
                    <Select>
                      <SelectTrigger id="maintenanceType">
                        <SelectValue placeholder="Select issue type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Plumbing">Plumbing</SelectItem>
                        <SelectItem value="Electrical">Electrical</SelectItem>
                        <SelectItem value="HVAC">HVAC</SelectItem>
                        <SelectItem value="Carpentry">Carpentry</SelectItem>
                        <SelectItem value="Pest Control">Pest Control</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="maintenancePriority">Priority</Label>
                  <Select>
                    <SelectTrigger id="maintenancePriority">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="maintenanceDescription">Details</Label>
                  <Textarea 
                    id="maintenanceDescription" 
                    placeholder="Detailed description of the maintenance issue" 
                    rows={4}
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Submit Request</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
