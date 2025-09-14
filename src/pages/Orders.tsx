
import { ShoppingCart, FileDown, Search, Filter, ArrowUpDown, Eye, Package, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Sample order data
const orders = [
  {
    id: "ORD-2025-001",
    supplier: "Delhi Electrical Supply Co.",
    items: [
      { name: "Light Bulbs (LED)", quantity: 100 },
      { name: "Circuit Breaker", quantity: 20 }
    ],
    totalAmount: 36000,
    dateOrdered: "01 Apr 2025",
    expectedDelivery: "08 Apr 2025",
    status: "Pending",
  },
  {
    id: "ORD-2025-002",
    supplier: "Mumbai Plumbing Solutions",
    items: [
      { name: "Water Filter Cartridge", quantity: 50 },
      { name: "Bathroom Fixture Set", quantity: 10 }
    ],
    totalAmount: 87000,
    dateOrdered: "29 Mar 2025",
    expectedDelivery: "05 Apr 2025",
    status: "Shipped",
  },
  {
    id: "ORD-2025-003",
    supplier: "Gurugram Security Systems",
    items: [
      { name: "Door Lock Set (Smart)", quantity: 25 }
    ],
    totalAmount: 87500,
    dateOrdered: "28 Mar 2025",
    expectedDelivery: "04 Apr 2025",
    status: "Delivered",
  },
  {
    id: "ORD-2025-004",
    supplier: "Delhi Electrical Supply Co.",
    items: [
      { name: "Circuit Breaker", quantity: 15 }
    ],
    totalAmount: 16500,
    dateOrdered: "27 Mar 2025",
    expectedDelivery: "03 Apr 2025",
    status: "Delivered",
  },
  {
    id: "ORD-2025-005",
    supplier: "Pune Paint Supply",
    items: [
      { name: "Paint - White (5L)", quantity: 30 }
    ],
    totalAmount: 54000,
    dateOrdered: "25 Mar 2025",
    expectedDelivery: "02 Apr 2025",
    status: "Delivered",
  },
];

export default function Orders() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
          <p className="text-muted-foreground">
            Manage purchase orders and track deliveries
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <FileDown className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button>
            <ShoppingCart className="w-4 h-4 mr-2" />
            New Order
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <ShoppingCart className="w-5 h-5 mr-2 text-primary" />
              <div className="text-2xl font-bold">{orders.length}</div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Package className="w-5 h-5 mr-2 text-amber-500" />
              <div className="text-2xl font-bold">
                {orders.filter(order => order.status === "Pending").length}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Shipped Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <ShoppingCart className="w-5 h-5 mr-2 text-blue-500" />
              <div className="text-2xl font-bold">
                {orders.filter(order => order.status === "Shipped").length}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Delivered Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Check className="w-5 h-5 mr-2 text-green-500" />
              <div className="text-2xl font-bold">
                {orders.filter(order => order.status === "Delivered").length}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            className="pl-10"
          />
        </div>
        <div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>
                <Button variant="ghost" size="sm" className="p-0 h-auto font-medium flex items-center">
                  Amount <ArrowUpDown className="ml-2 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead>Date Ordered</TableHead>
              <TableHead>Expected Delivery</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.supplier}</TableCell>
                <TableCell>
                  {order.items.map((item, index) => (
                    <div key={index} className="text-sm">
                      {item.name} ({item.quantity})
                      {index < order.items.length - 1 && ", "}
                    </div>
                  ))}
                </TableCell>
                <TableCell>₹{order.totalAmount.toLocaleString('en-IN')}</TableCell>
                <TableCell>{order.dateOrdered}</TableCell>
                <TableCell>{order.expectedDelivery}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      order.status === "Delivered" 
                        ? "bg-green-500/10 text-green-500 border-green-500/20" 
                        : order.status === "Shipped" 
                          ? "bg-blue-500/10 text-blue-500 border-blue-500/20" 
                          : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
