import { useState, useEffect } from "react";
import { 
  Package, 
  Search, 
  Plus, 
  FileDown, 
  FileUp, 
  Filter, 
  ArrowUpDown,
  Edit,
  Trash,
  Eye,
  SlidersHorizontal,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useIsMobile } from "@/hooks/use-mobile.tsx";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  category: string;
  inStock: number;
  minStock: number;
  price: number;
  location: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  lastUpdated: string;
};

type InventoryFormData = {
  name: string;
  sku: string;
  category: string;
  inStock: number;
  minStock: number;
  price: number;
  location: string;
};

const initialInventoryItems: InventoryItem[] = [
  {
    id: 1,
    name: "Light Bulbs (LED)",
    sku: "LB-LED-100",
    category: "Electrical",
    inStock: 145,
    minStock: 20,
    price: 250,
    location: "Warehouse A",
    status: "In Stock",
    lastUpdated: "01 Apr 2025",
  },
  {
    id: 2,
    name: "Water Filter Cartridge",
    sku: "WF-CART-200",
    category: "Plumbing",
    inStock: 32,
    minStock: 15,
    price: 1200,
    location: "Warehouse B",
    status: "In Stock",
    lastUpdated: "30 Mar 2025",
  },
  {
    id: 3,
    name: "Door Lock Set (Smart)",
    sku: "DL-SMART-150",
    category: "Security",
    inStock: 8,
    minStock: 10,
    price: 3500,
    location: "Warehouse A",
    status: "Low Stock",
    lastUpdated: "28 Mar 2025",
  },
  {
    id: 4,
    name: "Paint - White (5L)",
    sku: "PT-WHT-5L",
    category: "Maintenance",
    inStock: 54,
    minStock: 10,
    price: 1800,
    location: "Warehouse C",
    status: "In Stock",
    lastUpdated: "25 Mar 2025",
  },
  {
    id: 5,
    name: "Air Conditioner Filter",
    sku: "AC-FLTR-300",
    category: "HVAC",
    inStock: 0,
    minStock: 25,
    price: 450,
    location: "Warehouse B",
    status: "Out of Stock",
    lastUpdated: "01 Apr 2025",
  },
  {
    id: 6,
    name: "Bathroom Fixture Set",
    sku: "BF-SET-100",
    category: "Plumbing",
    inStock: 12,
    minStock: 5,
    price: 2700,
    location: "Warehouse C",
    status: "In Stock",
    lastUpdated: "02 Apr 2025",
  },
  {
    id: 7,
    name: "Circuit Breaker",
    sku: "CB-100A",
    category: "Electrical",
    inStock: 3,
    minStock: 5,
    price: 1100,
    location: "Warehouse A",
    status: "Low Stock",
    lastUpdated: "31 Mar 2025",
  },
];

const categories = [
  "All",
  "Electrical",
  "Plumbing",
  "Security",
  "Maintenance",
  "HVAC"
];

const locations = [
  "All",
  "Warehouse A",
  "Warehouse B",
  "Warehouse C"
];

export default function Inventory() {
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventoryItems);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [sortConfig, setSortConfig] = useState<{key: keyof InventoryItem, direction: 'asc' | 'desc'} | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  const isMobile = useIsMobile();

  const addForm = useForm<InventoryFormData>({
    defaultValues: {
      name: "",
      sku: "",
      category: "",
      inStock: 0,
      minStock: 0,
      price: 0,
      location: "",
    }
  });

  const editForm = useForm<InventoryFormData>({
    defaultValues: {
      name: "",
      sku: "",
      category: "",
      inStock: 0,
      minStock: 0,
      price: 0,
      location: "",
    }
  });

  useEffect(() => {
    if (!isAddDialogOpen) {
      addForm.reset();
    }
  }, [isAddDialogOpen, addForm]);

  useEffect(() => {
    if (selectedItem && isEditDialogOpen) {
      editForm.reset({
        name: selectedItem.name,
        sku: selectedItem.sku,
        category: selectedItem.category,
        inStock: selectedItem.inStock,
        minStock: selectedItem.minStock,
        price: selectedItem.price,
        location: selectedItem.location,
      });
    }
  }, [selectedItem, isEditDialogOpen, editForm]);

  const requestSort = (key: keyof InventoryItem) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getFilteredAndSortedItems = () => {
    let filteredItems = inventoryItems.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesLocation = selectedLocation === "All" || item.location === selectedLocation;
      return matchesSearch && matchesCategory && matchesLocation;
    });

    if (sortConfig !== null) {
      filteredItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filteredItems;
  };

  const filteredItems = getFilteredAndSortedItems();

  const totalItems = inventoryItems.length;
  const lowStockItems = inventoryItems.filter(item => item.status === "Low Stock").length;
  const outOfStockItems = inventoryItems.filter(item => item.status === "Out of Stock").length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.price * item.inStock), 0);

  const updateStockStatus = (item: InventoryItem): InventoryItem => {
    let status: InventoryItem["status"] = "In Stock";
    
    if (item.inStock === 0) {
      status = "Out of Stock";
    } else if (item.inStock <= item.minStock) {
      status = "Low Stock";
    }
    
    return { ...item, status };
  };

  const handleAddItem = (data: InventoryFormData) => {
    const newItem: InventoryItem = {
      id: Math.max(...inventoryItems.map(item => item.id)) + 1,
      name: data.name,
      sku: data.sku,
      category: data.category,
      inStock: data.inStock,
      minStock: data.minStock,
      price: data.price,
      location: data.location,
      status: "In Stock",
      lastUpdated: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    };
    
    const updatedItem = updateStockStatus(newItem);
    setInventoryItems([...inventoryItems, updatedItem]);
    
    setIsAddDialogOpen(false);
    toast.success("New inventory item added successfully!");
  };

  const handleEditItem = (data: InventoryFormData) => {
    if (!selectedItem) return;
    
    const updatedItems = inventoryItems.map(item => {
      if (item.id === selectedItem.id) {
        const updatedItem = {
          ...item,
          name: data.name,
          sku: data.sku,
          category: data.category,
          inStock: data.inStock,
          minStock: data.minStock,
          price: data.price,
          location: data.location,
          lastUpdated: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        };
        return updateStockStatus(updatedItem);
      }
      return item;
    });
    
    setInventoryItems(updatedItems);
    setIsEditDialogOpen(false);
    toast.success("Inventory item updated successfully!");
  };

  const handleDeleteItem = () => {
    if (!selectedItem) return;
    
    const updatedItems = inventoryItems.filter(item => item.id !== selectedItem.id);
    setInventoryItems(updatedItems);
    toast.success("Inventory item deleted successfully!");
  };

  const handleUpdateStock = (itemId: number, amount: number) => {
    const updatedItems = inventoryItems.map(item => {
      if (item.id === itemId) {
        const newStockLevel = Math.max(0, item.inStock + amount);
        const updatedItem = {
          ...item,
          inStock: newStockLevel,
          lastUpdated: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        };
        return updateStockStatus(updatedItem);
      }
      return item;
    });
    
    setInventoryItems(updatedItems);
    toast.success(`Stock level ${amount > 0 ? 'increased' : 'decreased'} successfully!`);
  };

  const exportToCSV = () => {
    const headers = "ID,Name,SKU,Category,In Stock,Min Stock,Price,Location,Status,Last Updated\n";
    const csvData = inventoryItems.map(item => 
      `${item.id},"${item.name}",${item.sku},${item.category},${item.inStock},${item.minStock},${item.price},${item.location},${item.status},${item.lastUpdated}`
    ).join("\n");
    
    const blob = new Blob([headers + csvData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `inventory_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Inventory data exported to CSV!");
  };

  const handleImport = () => {
    toast.info("CSV import functionality would be implemented here");
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedLocation("All");
    setSortConfig(null);
    toast.success("All filters cleared!");
  };

  const viewItemDetails = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsViewDialogOpen(true);
  };

  const openEditDialog = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsEditDialogOpen(true);
  };
  
  const openDeleteConfirmation = (item: InventoryItem) => {
    setSelectedItem(item);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (selectedCategory !== "All") count++;
    if (selectedLocation !== "All") count++;
    if (searchTerm) count++;
    return count;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">
            Manage your inventory items, stock levels, and supplies
          </p>
        </div>
        <div className="flex gap-3">
          {!isMobile && (
            <>
              <Button variant="outline" onClick={exportToCSV}>
                <FileDown className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" onClick={handleImport}>
                <FileUp className="w-4 h-4 mr-2" />
                Import
              </Button>
            </>
          )}
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[550px]">
              <Form {...addForm}>
                <form onSubmit={addForm.handleSubmit(handleAddItem)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={addForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Item Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Light Bulbs (LED)" {...field} required />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={addForm.control}
                      name="sku"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>SKU</FormLabel>
                          <FormControl>
                            <Input placeholder="LB-LED-100" {...field} required />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={addForm.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select 
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories.filter(c => c !== "All").map((category) => (
                                <SelectItem key={category} value={category}>{category}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={addForm.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select location" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {locations.filter(l => l !== "All").map((location) => (
                                <SelectItem key={location} value={location}>{location}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <FormField
                      control={addForm.control}
                      name="inStock"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Stock</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="100" 
                              {...field}
                              onChange={e => field.onChange(parseInt(e.target.value) || 0)} 
                              required 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={addForm.control}
                      name="minStock"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Minimum Stock</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="20" 
                              {...field} 
                              onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                              required 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={addForm.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Price (₹)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="250" 
                              {...field} 
                              onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                              required 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button type="button" variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Add Item</Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {!isMobile && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Package className="w-5 h-5 mr-2 text-primary" />
                <div className="text-2xl font-bold">{totalItems}</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Low Stock Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Package className="w-5 h-5 mr-2 text-amber-500" />
                <div className="text-2xl font-bold">{lowStockItems}</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Out of Stock Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Package className="w-5 h-5 mr-2 text-red-500" />
                <div className="text-2xl font-bold">{outOfStockItems}</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Inventory Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Package className="w-5 h-5 mr-2 text-green-500" />
                <div className="text-2xl font-bold">
                  ₹{totalValue.toLocaleString('en-IN')}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {isMobile && (
        <div className="flex justify-between mb-2">
          <div className="flex gap-2">
            <Badge variant="outline" className="font-normal">
              Total: {totalItems}
            </Badge>
            {lowStockItems > 0 && (
              <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20 font-normal">
                Low: {lowStockItems}
              </Badge>
            )}
            {outOfStockItems > 0 && (
              <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20 font-normal">
                Out: {outOfStockItems}
              </Badge>
            )}
          </div>
          <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20 font-normal">
            ₹{totalValue.toLocaleString('en-IN')}
          </Badge>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        {isMobile ? (
          <div className="flex w-full justify-between">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center" 
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {getActiveFilterCount() > 0 && (
                <Badge className="ml-2 bg-primary h-5 w-5 p-0 flex items-center justify-center">
                  {getActiveFilterCount()}
                </Badge>
              )}
            </Button>
            
            {getActiveFilterCount() > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={clearFilters}
              >
                Reset
              </Button>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-4 w-full md:w-auto">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full md:w-auto">
                  <Filter className="w-4 h-4 mr-2" />
                  Actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Filter Options</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => clearFilters()}>Clear All Filters</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Sort By</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => requestSort('name')}>Name</DropdownMenuItem>
                <DropdownMenuItem onClick={() => requestSort('inStock')}>Stock Level</DropdownMenuItem>
                <DropdownMenuItem onClick={() => requestSort('price')}>Price</DropdownMenuItem>
                <DropdownMenuItem onClick={() => requestSort('lastUpdated')}>Last Updated</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      {isMobile && showMobileFilters && (
        <div className="space-y-4 mb-4 p-4 border rounded-md bg-card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium">Filters</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8" 
              onClick={() => setShowMobileFilters(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium mb-1 block">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-1 block">Location</label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map(location => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-1 block">Sort By</label>
              <Select 
                value={sortConfig ? `${sortConfig.key}-${sortConfig.direction}` : ""}
                onValueChange={(value) => {
                  if (value) {
                    const [key, direction] = value.split('-');
                    setSortConfig({ 
                      key: key as keyof InventoryItem, 
                      direction: direction as 'asc' | 'desc' 
                    });
                  }
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sort by..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                  <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                  <SelectItem value="inStock-asc">Stock (Low to High)</SelectItem>
                  <SelectItem value="inStock-desc">Stock (High to Low)</SelectItem>
                  <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                  <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="pt-2 flex justify-between">
            <Button variant="outline" size="sm" onClick={clearFilters}>Reset All</Button>
            <Button size="sm" onClick={() => setShowMobileFilters(false)}>Apply Filters</Button>
          </div>
        </div>
      )}

      <div className="rounded-md border overflow-hidden">
        {isMobile ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-card z-10">
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      No inventory items found matching your criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-xs text-muted-foreground">{item.sku}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <div>{item.inStock} / {item.minStock}</div>
                          <Badge 
                            variant="outline" 
                            className={
                              item.status === "In Stock" 
                                ? "bg-green-500/10 text-green-500 border-green-500/20 text-xs w-fit" 
                                : item.status === "Low Stock" 
                                  ? "bg-amber-500/10 text-amber-500 border-amber-500/20 text-xs w-fit" 
                                  : "bg-red-500/10 text-red-500 border-red-500/20 text-xs w-fit"
                            }
                          >
                            {item.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>₹{item.price}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => viewItemDetails(item)}
                            title="View details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => openEditDialog(item)}
                            title="Edit item"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => openDeleteConfirmation(item)}
                                title="Delete item"
                              >
                                <Trash className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently delete "{item.name}" from your inventory. This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDeleteItem} className="bg-red-600 hover:bg-red-700">
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item Name</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="p-0 h-auto font-medium flex items-center"
                    onClick={() => requestSort('inStock')}
                  >
                    Stock <ArrowUpDown className="ml-2 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="p-0 h-auto font-medium flex items-center"
                    onClick={() => requestSort('price')}
                  >
                    Price <ArrowUpDown className="ml-2 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="p-0 h-auto font-medium flex items-center"
                    onClick={() => requestSort('lastUpdated')}
                  >
                    Last Updated <ArrowUpDown className="ml-2 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center">
                    No inventory items found matching your criteria.
                  </TableCell>
                </TableRow>
              ) : (
                filteredItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.sku}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>{item.inStock} / {item.minStock}</TableCell>
                    <TableCell>₹{item.price}</TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={
                          item.status === "In Stock" 
                            ? "bg-green-500/10 text-green-500 border-green-500/20" 
                            : item.status === "Low Stock" 
                              ? "bg-amber-500/10 text-amber-500 border-amber-500/20" 
                              : "bg-red-500/10 text-red-500 border-red-500/20"
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{item.lastUpdated}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => viewItemDetails(item)}
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => openEditDialog(item)}
                          title="Edit item"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => openDeleteConfirmation(item)}
                              title="Delete item"
                            >
                              <Trash className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will permanently delete "{item.name}" from your inventory. This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={handleDeleteItem} className="bg-red-600 hover:bg-red-700">
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </div>

      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>Inventory Item Details</DialogTitle>
            <DialogDescription>
              Complete information about the selected inventory item.
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Item Name</h3>
                  <p className="text-base">{selectedItem.name}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">SKU</h3>
                  <p className="text-base">{selectedItem.sku}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Category</h3>
                  <p className="text-base">{selectedItem.category}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
                  <p className="text-base">{selectedItem.location}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Current Stock</h3>
                  <p className="text-base">{selectedItem.inStock}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Min Stock</h3>
                  <p className="text-base">{selectedItem.minStock}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Price</h3>
                  <p className="text-base">₹{selectedItem.price}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                  <Badge 
                    variant="outline" 
                    className={
                      selectedItem.status === "In Stock" 
                        ? "bg-green-500/10 text-green-500 border-green-500/20" 
                        : selectedItem.status === "Low Stock" 
                          ? "bg-amber-500/10 text-amber-500 border-amber-500/20" 
                          : "bg-red-500/10 text-red-500 border-red-500/20"
                    }
                  >
                    {selectedItem.status}
                  </Badge>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Last Updated</h3>
                  <p className="text-base">{selectedItem.lastUpdated}</p>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="text-sm font-medium mb-2">Update Stock</h3>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => handleUpdateStock(selectedItem.id, -1)}
                    disabled={selectedItem.inStock <= 0}
                  >
                    -1
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleUpdateStock(selectedItem.id, -5)}
                    disabled={selectedItem.inStock < 5}
                  >
                    -5
                  </Button>
                  <div className="flex-1 text-center font-medium">
                    {selectedItem.inStock}
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => handleUpdateStock(selectedItem.id, 5)}
                  >
                    +5
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleUpdateStock(selectedItem.id, 1)}
                  >
                    +1
                  </Button>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>Edit Inventory Item</DialogTitle>
            <DialogDescription>
              Update details for this inventory item.
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <Form {...editForm}>
              <form onSubmit={editForm.handleSubmit(handleEditItem)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={editForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Item Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Light Bulbs (LED)" {...field} required />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={editForm.control}
                    name="sku"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>SKU</FormLabel>
                        <FormControl>
                          <Input placeholder="LB-LED-100" {...field} required />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={editForm.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select 
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categories.filter(c => c !== "All").map((category) => (
                              <SelectItem key={category} value={category}>{category}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={editForm.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select location" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {locations.filter(l => l !== "All").map((location) => (
                              <SelectItem key={location} value={location}>{location}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={editForm.control}
                    name="inStock"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Stock</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field}
                            onChange={e => field.onChange(parseInt(e.target.value) || 0)} 
                            required 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={editForm.control}
                    name="minStock"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Minimum Stock</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field} 
                            onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                            required 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={editForm.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Price (₹)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field} 
                            onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                            required 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                  <Button type="submit">Save Changes</Button>
                </DialogFooter>
              </form>
            </Form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
