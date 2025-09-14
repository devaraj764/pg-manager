
import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";
import PropertyOccupancyChart from "@/components/dashboard/PropertyOccupancyChart";
import RecentTenants from "@/components/dashboard/RecentTenants";
import RecentMaintenance from "@/components/dashboard/RecentMaintenance";
import QuickActionTiles from "@/components/dashboard/QuickActionTiles";
import { Users, DoorClosed, IndianRupee, Wrench, ChevronRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { MobileDashboard } from "@/components/ui/mobile-dashboard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const isMobile = useIsMobile();

  // Mobile version uses the dedicated MobileDashboard component
  if (isMobile) {
    return <MobileDashboard />;
  }

  // Desktop dashboard layout with the new minimalist design
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header section with navigation menu */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-background text-sm">Overview</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[250px] gap-2 p-2">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/dashboard" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                        <div className="text-sm font-medium leading-none">All Items</div>
                        <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">View your complete dashboard</div>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/finances" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                        <div className="text-sm font-medium leading-none">Financial Summary</div>
                        <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">Review your financial metrics</div>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-background text-sm">Time Period</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[150px] gap-2 p-2">
                  <li className="row-span-3">
                    <NavigationMenuLink asChild>
                      <a href="#" className="flex select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-3 no-underline outline-none focus:shadow-md">
                        <div className="text-sm font-medium">Current Month</div>
                      </a>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <a href="#" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                        <div className="text-sm font-medium leading-none">Last Month</div>
                      </a>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <a href="#" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                        <div className="text-sm font-medium leading-none">Last Quarter</div>
                      </a>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      
      {/* Key metrics section with clean stat cards */}
      <div className="grid grid-cols-4 gap-5">
        <StatCard 
          title="Total Tenants"
          value="42"
          description="Current active tenants"
          icon={Users}
          trend={{ value: 8, isPositive: true }}
          iconBackground="bg-[#f7f7f7] text-black"
        />
        <StatCard 
          title="Occupancy Rate"
          value="89%"
          description="Rooms occupied"
          icon={DoorClosed}
          trend={{ value: 4, isPositive: true }}
          iconBackground="bg-[#f7f7f7] text-black"
        />
        <StatCard 
          title="Revenue (Apr)"
          value="₹4.25L"
          description="17% increase from Mar"
          icon={IndianRupee}
          trend={{ value: 17, isPositive: true }}
          iconBackground="bg-[#f7f7f7] text-black"
        />
        <StatCard 
          title="Maintenance"
          value="3"
          description="Open requests"
          icon={Wrench}
          trend={{ value: 2, isPositive: false }}
          iconBackground="bg-[#f7f7f7] text-black"
        />
      </div>
      
      {/* Quick actions section with modern tile design */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-medium tracking-tight">Quick Actions</h2>
          <Button variant="ghost" size="sm" className="text-sm">
            View All <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        <Card className="border border-[#eaeaea] bg-[#fcfcfc] shadow-sm">
          <CardContent className="p-6">
            <QuickActionTiles />
          </CardContent>
        </Card>
      </div>
      
      <Separator className="my-8 bg-[#eaeaea]" />
      
      {/* Charts and data section with a cleaner layout */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1">
          <h2 className="text-xl font-medium tracking-tight mb-5">Occupancy Overview</h2>
          <Card className="border border-[#eaeaea] bg-[#fcfcfc] shadow-sm h-[calc(100%-2.5rem)]">
            <CardContent className="p-4">
              <Suspense fallback={<div className="flex items-center justify-center h-[300px]">Loading chart data...</div>}>
                <PropertyOccupancyChart />
              </Suspense>
            </CardContent>
          </Card>
        </div>
        
        <div className="col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-medium tracking-tight">Recent Tenants</h2>
              <Button variant="ghost" size="sm" className="text-sm" asChild>
                <Link to="/tenants">
                  View All <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <Card className="border border-[#eaeaea] bg-[#fcfcfc] shadow-sm">
              <CardContent className="p-4">
                <RecentTenants />
              </CardContent>
            </Card>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-medium tracking-tight">Maintenance Requests</h2>
              <Button variant="ghost" size="sm" className="text-sm" asChild>
                <Link to="/maintenance">
                  View All <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <Card className="border border-[#eaeaea] bg-[#fcfcfc] shadow-sm">
              <CardContent className="p-4">
                <RecentMaintenance />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
