
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Users,
  DoorOpen,
  Settings,
  CreditCard,
  Wrench,
  Store,
  Package,
  Utensils,
  Building,
  CalendarClock,
  IndianRupee,
  MessageSquare
} from "lucide-react";

export default function AppSidebar() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="hidden md:flex h-full w-[250px] flex-col border-r bg-background z-40">
      <div className="flex h-14 items-center border-b px-4">
        <NavLink to="/dashboard" className="flex items-center gap-2 font-semibold">
          <Building className="h-6 w-6" />
          <span>PG Manager</span>
        </NavLink>
      </div>

      <div className="flex-1 overflow-y-auto py-2 scrollbar-thin">
        <nav className="grid gap-1 px-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/tenants"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <Users className="h-5 w-5" />
            <span>Tenants</span>
          </NavLink>

          <NavLink
            to="/rooms"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <DoorOpen className="h-5 w-5" />
            <span>Rooms</span>
          </NavLink>

          <NavLink
            to="/finances"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <CreditCard className="h-5 w-5" />
            <span>Finances</span>
          </NavLink>
          
          <NavLink
            to="/tenant-fees"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <IndianRupee className="h-5 w-5" />
            <span>Tenant Fees</span>
          </NavLink>

          <NavLink
            to="/maintenance"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <Wrench className="h-5 w-5" />
            <span>Maintenance</span>
          </NavLink>
          
          <NavLink
            to="/suppliers"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <Store className="h-5 w-5" />
            <span>Suppliers</span>
          </NavLink>
          
          <NavLink
            to="/inventory"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <Package className="h-5 w-5" />
            <span>Inventory</span>
          </NavLink>
          
          <NavLink
            to="/outings"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <CalendarClock className="h-5 w-5" />
            <span>Outings & Leaves</span>
          </NavLink>
          
          <NavLink
            to="/mess"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <Utensils className="h-5 w-5" />
            <span>Mess</span>
          </NavLink>
          
          <NavLink
            to="/messaging"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "transparent"
              )
            }
          >
            <MessageSquare className="h-5 w-5" />
            <span>Messaging</span>
          </NavLink>
        </nav>
      </div>

      <div className="h-14 border-t flex items-center px-3">
        <Button variant="outline" className="w-full" asChild>
          <NavLink to="/settings">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </NavLink>
        </Button>
      </div>
    </aside>
  );
}
