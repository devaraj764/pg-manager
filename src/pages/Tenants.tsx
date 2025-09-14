
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Filter, X } from "lucide-react";
import { TenantFilters, TenantFilterOptions } from "@/components/tenants/TenantFilters";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
  DrawerFooter,
} from "@/components/ui/drawer";
import AddTenantForm from "@/components/tenants/AddTenantForm";

// Sample tenant data with 10 additional entries
const tenantsData = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.s@example.com",
    phone: "+91 9876543210",
    property: "Harmony PG",
    unit: "Room 101",
    floor: "1",
    moveInDate: "2024-12-15",
    status: "Active",
    image: "",
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya.p@example.com",
    phone: "+91 9876543211",
    property: "Harmony PG",
    unit: "Room 102",
    floor: "1",
    moveInDate: "2025-01-10",
    status: "Active",
    image: "",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit.k@example.com",
    phone: "+91 9876543212",
    property: "Harmony PG",
    unit: "Room 201",
    floor: "2",
    moveInDate: "2025-02-05",
    status: "Pending",
    image: "",
  },
  {
    id: 4,
    name: "Sunita Verma",
    email: "sunita.v@example.com",
    phone: "+91 9876543213",
    property: "Harmony PG",
    unit: "Room 202",
    floor: "2",
    moveInDate: "2025-01-20",
    status: "Active",
    image: "",
  },
  {
    id: 5,
    name: "Vikrant Singh",
    email: "vikrant.s@example.com",
    phone: "+91 9876543214",
    property: "Harmony PG",
    unit: "Room 201",
    floor: "2",
    moveInDate: "2024-11-15",
    status: "Active",
    image: "",
  },
  // Additional tenant entries
  {
    id: 6,
    name: "Neha Gupta",
    email: "neha.g@example.com",
    phone: "+91 9876543215",
    property: "Harmony PG",
    unit: "Room 202",
    floor: "2",
    moveInDate: "2024-12-01",
    status: "Active",
    image: "",
  },
  {
    id: 7,
    name: "Rohan Joshi",
    email: "rohan.j@example.com",
    phone: "+91 9876543216",
    property: "Harmony PG",
    unit: "Room 402",
    floor: "4",
    moveInDate: "2025-01-05",
    status: "Active",
    image: "",
  },
  {
    id: 8,
    name: "Ananya Desai",
    email: "ananya.d@example.com",
    phone: "+91 9876543217",
    property: "Harmony PG",
    unit: "Room 301",
    floor: "3",
    moveInDate: "2024-11-10",
    status: "Active",
    image: "",
  },
  {
    id: 9,
    name: "Karan Malhotra",
    email: "karan.m@example.com",
    phone: "+91 9876543218",
    property: "Harmony PG",
    unit: "Room 305",
    floor: "3",
    moveInDate: "2025-03-01",
    status: "Pending",
    image: "",
  },
  {
    id: 10,
    name: "Divya Saxena",
    email: "divya.s@example.com",
    phone: "+91 9876543219",
    property: "Harmony PG",
    unit: "Room 307",
    floor: "3",
    moveInDate: "2024-12-10",
    status: "Active",
    image: "",
  },
  {
    id: 11,
    name: "Rajat Mehra",
    email: "rajat.m@example.com",
    phone: "+91 9876543220",
    property: "Harmony PG",
    unit: "Room 401",
    floor: "4",
    moveInDate: "2025-02-10",
    status: "Pending",
    image: "",
  },
  {
    id: 12,
    name: "Meera Reddy",
    email: "meera.r@example.com",
    phone: "+91 9876543221",
    property: "Harmony PG",
    unit: "Room 403",
    floor: "4",
    moveInDate: "2024-10-25",
    status: "Active",
    image: "",
  },
  {
    id: 13,
    name: "Prakash Iyer",
    email: "prakash.i@example.com",
    phone: "+91 9876543222",
    property: "Harmony PG",
    unit: "Room 104",
    floor: "1",
    moveInDate: "2024-11-05",
    status: "Active",
    image: "",
  },
  {
    id: 14,
    name: "Tanya Sharma",
    email: "tanya.s@example.com",
    phone: "+91 9876543223",
    property: "Harmony PG",
    unit: "Room 204",
    floor: "2",
    moveInDate: "2024-09-15",
    status: "Former",
    image: "",
  },
  {
    id: 15,
    name: "Arjun Nair",
    email: "arjun.n@example.com",
    phone: "+91 9876543224",
    property: "Harmony PG",
    unit: "Room 306",
    floor: "3",
    moveInDate: "2024-08-20",
    status: "Former",
    image: "",
  },
];

export default function Tenants() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [filterOptions, setFilterOptions] = useState<TenantFilterOptions>({
    search: "",
    room: "",
    floor: "",
    status: "",
    moveInDate: "",
  });
  const [filteredTenants, setFilteredTenants] = useState(tenantsData);
  const [currentPage, setCurrentPage] = useState(1);
  const tenantsPerPage = 10; // Increased from 6 to 10 for table view
  const [addTenantDialogOpen, setAddTenantDialogOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const isMobile = useIsMobile();

  // Apply filters when tab or filter options change
  useEffect(() => {
    let result = tenantsData;

    // Filter by tab first
    if (activeTab !== "all") {
      result = result.filter(tenant => tenant.status.toLowerCase() === activeTab);
    }

    // Apply search
    if (filterOptions.search) {
      const searchLower = filterOptions.search.toLowerCase();
      result = result.filter(tenant => 
        tenant.name.toLowerCase().includes(searchLower) ||
        tenant.email.toLowerCase().includes(searchLower) ||
        tenant.phone.toLowerCase().includes(searchLower)
      );
    }

    // Apply room filter
    if (filterOptions.room) {
      result = result.filter(tenant => tenant.unit.includes(filterOptions.room));
    }
    
    // Apply floor filter
    if (filterOptions.floor) {
      result = result.filter(tenant => tenant.floor === filterOptions.floor);
    }
    
    // Apply status filter
    if (filterOptions.status) {
      result = result.filter(tenant => tenant.status.toLowerCase() === filterOptions.status.toLowerCase());
    }
    
    // Apply move-in date filter
    if (filterOptions.moveInDate) {
      const now = new Date();
      switch (filterOptions.moveInDate) {
        case "last-week":
          const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          result = result.filter(tenant => new Date(tenant.moveInDate) >= lastWeek);
          break;
        case "last-month":
          const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
          result = result.filter(tenant => new Date(tenant.moveInDate) >= lastMonth);
          break;
        case "last-3-months":
          const last3Months = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
          result = result.filter(tenant => new Date(tenant.moveInDate) >= last3Months);
          break;
        case "last-year":
          const lastYear = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
          result = result.filter(tenant => new Date(tenant.moveInDate) >= lastYear);
          break;
      }
    }

    setFilteredTenants(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [activeTab, filterOptions]);

  // Count tenants by status for tabs
  const tenantCounts = {
    all: tenantsData.length,
    active: tenantsData.filter(tenant => tenant.status.toLowerCase() === "active").length,
    pending: tenantsData.filter(tenant => tenant.status.toLowerCase() === "pending").length,
    former: tenantsData.filter(tenant => tenant.status.toLowerCase() === "former").length,
  };

  const handleFilterChange = (filters: TenantFilterOptions) => {
    setFilterOptions(filters);
  };

  // Handle adding a new tenant
  const handleAddTenant = (data: any) => {
    // We would normally send this to an API
    console.log("New tenant data:", data);
    // Close the dialog
    setAddTenantDialogOpen(false);
    // Show success message (in a real app, this would happen after API success)
    alert("Tenant added successfully!");
  };

  // Navigate to tenant details page
  const handleTenantRowClick = (tenantId: number) => {
    navigate(`/tenants/${tenantId}`);
  };

  // Calculate pagination
  const indexOfLastTenant = currentPage * tenantsPerPage;
  const indexOfFirstTenant = indexOfLastTenant - tenantsPerPage;
  const currentTenants = filteredTenants.slice(indexOfFirstTenant, indexOfLastTenant);
  const totalPages = Math.ceil(filteredTenants.length / tenantsPerPage);

  // Function to generate pagination items
  const generatePaginationItems = () => {
    const items = [];
    const MAX_VISIBLE_PAGES = 5;

    if (totalPages <= MAX_VISIBLE_PAGES) {
      // Show all pages if total pages are less than or equal to max visible
      for (let i = 1; i <= totalPages; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink 
              isActive={currentPage === i} 
              onClick={() => setCurrentPage(i)}
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }
    } else {
      // Always show first page
      items.push(
        <PaginationItem key={1}>
          <PaginationLink 
            isActive={currentPage === 1} 
            onClick={() => setCurrentPage(1)}
          >
            1
          </PaginationLink>
        </PaginationItem>
      );

      // Show ellipsis if current page is far from first page
      if (currentPage > 3) {
        items.push(
          <PaginationItem key="ellipsis-1">
            <PaginationEllipsis />
          </PaginationItem>
        );
      }

      // Show pages around current page
      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);

      for (let i = startPage; i <= endPage; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink 
              isActive={currentPage === i} 
              onClick={() => setCurrentPage(i)}
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }

      // Show ellipsis if current page is far from last page
      if (currentPage < totalPages - 2) {
        items.push(
          <PaginationItem key="ellipsis-2">
            <PaginationEllipsis />
          </PaginationItem>
        );
      }

      // Always show last page
      items.push(
        <PaginationItem key={totalPages}>
          <PaginationLink 
            isActive={currentPage === totalPages} 
            onClick={() => setCurrentPage(totalPages)}
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return items;
  };

  // Render Add Tenant dialog/drawer based on device
  const renderAddTenantDialog = () => {
    if (isMobile) {
      return (
        <Drawer open={addTenantDialogOpen} onOpenChange={setAddTenantDialogOpen}>
          <DrawerContent className="max-h-[90vh]">
            <DrawerHeader>
              <DrawerTitle>Add New Tenant</DrawerTitle>
            </DrawerHeader>
            <div className="px-4 overflow-y-auto">
              <AddTenantForm onSubmit={handleAddTenant} />
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      );
    }

    return (
      <Dialog open={addTenantDialogOpen} onOpenChange={setAddTenantDialogOpen}>
        <DialogContent className={isMobile ? "w-[95vw] max-w-md p-4 rounded-lg" : "max-w-4xl"}>
          <DialogHeader>
            <DialogTitle>Add New Tenant</DialogTitle>
          </DialogHeader>
          <div className={isMobile ? "max-h-[70vh] overflow-y-auto pb-4" : ""}>
            <AddTenantForm onSubmit={handleAddTenant} />
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tenants</h1>
          <p className="text-muted-foreground">
            Manage tenant information and records
          </p>
        </div>
        <Button onClick={() => setAddTenantDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Tenant
        </Button>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between mb-4">
          <TabsList className={isMobile ? "w-full" : ""}>
            <TabsTrigger value="all" className={isMobile ? "flex-1 text-xs" : ""}>
              All Tenants
              <span className={`ml-2 bg-muted px-2 py-0.5 rounded-full text-xs font-medium ${isMobile ? "hidden" : ""}`}>
                {tenantCounts.all}
              </span>
            </TabsTrigger>
            <TabsTrigger value="active" className={isMobile ? "flex-1 text-xs" : ""}>
              Active
              <span className={`ml-2 bg-muted px-2 py-0.5 rounded-full text-xs font-medium ${isMobile ? "hidden" : ""}`}>
                {tenantCounts.active}
              </span>
            </TabsTrigger>
            <TabsTrigger value="pending" className={isMobile ? "flex-1 text-xs" : ""}>
              Pending
              <span className={`ml-2 bg-muted px-2 py-0.5 rounded-full text-xs font-medium ${isMobile ? "hidden" : ""}`}>
                {tenantCounts.pending}
              </span>
            </TabsTrigger>
            <TabsTrigger value="former" className={isMobile ? "flex-1 text-xs" : ""}>
              Former
              <span className={`ml-2 bg-muted px-2 py-0.5 rounded-full text-xs font-medium ${isMobile ? "hidden" : ""}`}>
                {tenantCounts.former}
              </span>
            </TabsTrigger>
          </TabsList>
        </div>

        {isMobile ? (
          <div className="flex items-center justify-between mb-4">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search tenants..."
                className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/20"
                value={filterOptions.search}
                onChange={(e) => setFilterOptions({...filterOptions, search: e.target.value})}
              />
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="ml-2" 
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? <X className="h-4 w-4" /> : <Filter className="h-4 w-4" />}
            </Button>
          </div>
        ) : (
          <TenantFilters onFilterChange={handleFilterChange} />
        )}

        {/* Show filters on mobile only when toggled */}
        {isMobile && showFilters && (
          <div className="mb-4 p-4 border rounded-md">
            <TenantFilters onFilterChange={handleFilterChange} />
          </div>
        )}

        <TabsContent value={activeTab} className="mt-0">
          {filteredTenants.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-3">
                <div className="rounded-full bg-background p-2">
                  <span className="text-2xl">🔍</span>
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold">No tenants found</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                No tenants match your current filters. Try adjusting your search or filter criteria.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setFilterOptions({
                    search: "",
                    room: "",
                    floor: "",
                    status: "",
                    moveInDate: "",
                  });
                  setActiveTab("all");
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tenant</TableHead>
                      <TableHead className={isMobile ? "hidden" : ""}>Contact</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead className={isMobile ? "hidden" : ""}>Floor</TableHead>
                      <TableHead className={isMobile ? "hidden" : ""}>Move-in Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className={`text-right ${isMobile ? "hidden" : ""}`}>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentTenants.map((tenant) => (
                      <TableRow 
                        key={tenant.id} 
                        className={isMobile ? "cursor-pointer hover:bg-muted/50" : ""}
                        onClick={() => isMobile ? handleTenantRowClick(tenant.id) : null}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={tenant.image} />
                              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                {tenant.name.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{tenant.name}</div>
                              {isMobile && (
                                <div className="text-xs text-muted-foreground">{tenant.phone}</div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className={isMobile ? "hidden" : ""}>
                          <div className="text-sm text-muted-foreground">
                            <div>{tenant.email}</div>
                            <div>{tenant.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>{tenant.unit}</TableCell>
                        <TableCell className={isMobile ? "hidden" : ""}>{tenant.floor}</TableCell>
                        <TableCell className={isMobile ? "hidden" : ""}>
                          {new Date(tenant.moveInDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </TableCell>
                        <TableCell>
                          <Badge className={`
                            ${tenant.status === "Active" ? "bg-green-500" : 
                              tenant.status === "Pending" ? "bg-yellow-500" : 
                              "bg-gray-500"}
                          `}>
                            {tenant.status}
                          </Badge>
                        </TableCell>
                        <TableCell className={`text-right ${isMobile ? "hidden" : ""}`}>
                          <Link to={`/tenants/${tenant.id}`}>
                            <Button variant="outline" size="sm">View</Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-6">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                        />
                      </PaginationItem>
                      
                      {!isMobile && generatePaginationItems()}
                      
                      <PaginationItem>
                        <PaginationNext 
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          )}
        </TabsContent>
      </Tabs>

      {renderAddTenantDialog()}
    </div>
  );
}
