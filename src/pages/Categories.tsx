
import { useState } from "react";
import { Tags, Plus, Edit, Trash, Package, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const categories = [
  {
    id: 1,
    name: "Electrical",
    description: "All electrical items like bulbs, switches, etc.",
    items: 24,
    inUse: 18,
    stock: 86
  },
  {
    id: 2,
    name: "Plumbing",
    description: "All plumbing related items and fixtures.",
    items: 18,
    inUse: 12,
    stock: 56
  },
  {
    id: 3,
    name: "Furniture",
    description: "Beds, tables, chairs and other furniture items.",
    items: 32,
    inUse: 28,
    stock: 42
  },
  {
    id: 4,
    name: "Appliances",
    description: "Refrigerators, ACs, geysers and other appliances.",
    items: 15,
    inUse: 14,
    stock: 21
  },
  {
    id: 5,
    name: "Sanitization",
    description: "Cleaning supplies and sanitization items.",
    items: 10,
    inUse: 5,
    stock: 64
  }
];

export default function Categories() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const { toast } = useToast();

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Category Added",
      description: "New category has been successfully added to the system.",
      variant: "default",
    });
    setIsAddDialogOpen(false);
  };

  const sortedCategories = [...categories].sort((a, b) => {
    let compareA, compareB;
    
    switch (sortBy) {
      case "name":
        compareA = a.name;
        compareB = b.name;
        break;
      case "items":
        compareA = a.items;
        compareB = b.items;
        break;
      case "stock":
        compareA = a.stock;
        compareB = b.stock;
        break;
      default:
        compareA = a.name;
        compareB = b.name;
    }
    
    if (sortOrder === "asc") {
      return compareA > compareB ? 1 : -1;
    } else {
      return compareA < compareB ? 1 : -1;
    }
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">
            Manage inventory categories and classifications.
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {categories.map((category) => (
          <Card key={category.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Tags className="h-5 w-5 text-primary" />
                </div>
                <Badge variant="outline">{category.items} Items</Badge>
              </div>
              <h3 className="font-medium text-lg mb-1">{category.name}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{category.description}</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">In Use</span>
                    <span>{category.inUse}/{category.items}</span>
                  </div>
                  <Progress 
                    value={(category.inUse / category.items) * 100} 
                    className="h-2"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Stock</span>
                    <span>{category.stock} units</span>
                  </div>
                  <Progress 
                    value={(category.stock > 100 ? 100 : category.stock)} 
                    className="h-2"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-card rounded-lg border shadow-sm">
        <div className="p-4 flex items-center justify-between">
          <h2 className="font-semibold">All Categories</h2>
          <div className="relative">
            <Input 
              placeholder="Search categories..." 
              className="w-[250px]"
            />
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead 
                className="cursor-pointer"
                onClick={() => handleSort("name")}
              >
                <div className="flex items-center">
                  Name
                  {sortBy === "name" && (
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  )}
                </div>
              </TableHead>
              <TableHead>Description</TableHead>
              <TableHead 
                className="cursor-pointer"
                onClick={() => handleSort("items")}
              >
                <div className="flex items-center">
                  Items
                  {sortBy === "items" && (
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  )}
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer"
                onClick={() => handleSort("stock")}
              >
                <div className="flex items-center">
                  Stock
                  {sortBy === "stock" && (
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  )}
                </div>
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCategories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Package className="h-4 w-4 text-primary" />
                    </div>
                    {category.name}
                  </div>
                </TableCell>
                <TableCell className="max-w-[300px] truncate">{category.description}</TableCell>
                <TableCell>{category.items}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {category.stock}
                    <Progress 
                      value={(category.stock > 100 ? 100 : category.stock)} 
                      className="h-2 w-[60px]"
                    />
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Add Category Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
            <DialogDescription>
              Create a new category for organizing inventory items.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddCategory}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Category Name</Label>
                <Input id="name" placeholder="e.g., Electrical, Plumbing" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Briefly describe this category..." 
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="items">Initial Items</Label>
                  <Input 
                    id="items" 
                    type="number" 
                    min="0" 
                    placeholder="0" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stock">Initial Stock</Label>
                  <Input 
                    id="stock" 
                    type="number" 
                    min="0" 
                    placeholder="0" 
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save Category</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
