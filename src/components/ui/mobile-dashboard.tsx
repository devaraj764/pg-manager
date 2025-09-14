
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { IndianRupee, Users, Wrench, ChefHat, Bed, ShoppingBag, Key, Settings, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter, DrawerClose } from "@/components/ui/drawer";
import { Card } from "@/components/ui/card";

interface MobileMenuItem {
  icon: React.ReactNode;
  label: string;
  path: string;
  bgColor: string;
  iconColor: string;
}

export function MobileDashboard() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Properly handle the case when useAuth() might return null
  const auth = useAuth();
  // Set default user if auth is null/undefined or if user is null/undefined
  const user = auth?.user || {
    name: "Guest User",
    email: "guest@example.com",
    avatar: ""
  };
  
  // Clean minimalist style menu items
  const menuItems: MobileMenuItem[] = [
    {
      icon: <IndianRupee className="h-6 w-6" />,
      label: "Payment",
      path: "/tenant-fees",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    },
    {
      icon: <Users className="h-6 w-6" />,
      label: "Tenants",
      path: "/tenants",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    },
    {
      icon: <Bed className="h-6 w-6" />,
      label: "Rooms",
      path: "/rooms",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      label: "Maintenance",
      path: "/maintenance",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    },
    {
      icon: <ChefHat className="h-6 w-6" />,
      label: "Mess",
      path: "/mess",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    },
    {
      icon: <ShoppingBag className="h-6 w-6" />,
      label: "Inventory",
      path: "/inventory",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    },
    {
      icon: <Key className="h-6 w-6" />,
      label: "Outings",
      path: "/outings",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    },
    {
      icon: <Settings className="h-6 w-6" />,
      label: "Settings",
      path: "/settings",
      bgColor: "bg-white",
      iconColor: "text-gray-900"
    }
  ];
  
  const handleQuickSearch = () => {
    setSearchOpen(true);
  };
  
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast.success(`Searching for "${searchQuery}"`);
      setSearchOpen(false);
    }
  };
  
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      {/* Header with search button and user avatar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={handleQuickSearch} className="text-gray-700">
            <Search className="h-5 w-5" />
          </Button>
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="bg-gray-900 text-white">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Main menu grid - the only section on the page */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          {menuItems.map((item, index) => (
            <Link to={item.path} key={index} className="block">
              <Card className="flex flex-col items-center justify-center p-5 h-36 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mb-3">
                  <div className="text-gray-900">
                    {item.icon}
                  </div>
                </div>
                <span className="text-sm font-medium text-center text-gray-800">{item.label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Search drawer */}
      <Drawer open={searchOpen} onOpenChange={setSearchOpen}>
        <DrawerContent className="bg-white rounded-t-xl">
          <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-gray-300 mt-2 mb-4" />
          <DrawerHeader className="px-5 pb-0">
            <DrawerTitle className="text-lg font-semibold">Search</DrawerTitle>
          </DrawerHeader>
          <form onSubmit={handleSearchSubmit} className="px-5 py-4">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input type="search" placeholder="Search tenants, rooms, or payments..." className="pl-9 w-full h-12 rounded-xl text-base border-gray-200" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} autoFocus />
            </div>
            
            <div className="mt-5 space-y-2">
              <h4 className="text-sm font-medium">Quick Searches</h4>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="h-8 text-xs rounded-full border-gray-200" onClick={() => setSearchQuery("vacant rooms")}>
                  Vacant Rooms
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs rounded-full border-gray-200" onClick={() => setSearchQuery("due payments")}>
                  Due Payments
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs rounded-full border-gray-200" onClick={() => setSearchQuery("new tenants")}>
                  New Tenants
                </Button>
              </div>
            </div>
            
            <div className="mt-6">
              <Button type="submit" className="w-full rounded-xl h-12 bg-gray-900 text-white hover:bg-gray-800">Search</Button>
            </div>
          </form>
          <DrawerFooter className="px-5 py-4">
            <DrawerClose asChild>
              <Button variant="outline" className="rounded-xl border-gray-200">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
