import React from "react";
import { Button } from "@/components/ui/button";
import { IndianRupee, User, DoorOpen, Wrench, Package, AlertTriangle, 
  UserPlus, FileText, CalendarClock, Clipboard, Settings, MessagesSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

interface QuickActionTileProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
  isLarge?: boolean;
  isMinimalist?: boolean;
}

const QuickActionTile = ({ 
  icon, 
  title, 
  description, 
  color, 
  onClick, 
  isLarge = false,
  isMinimalist = false
}: QuickActionTileProps) => {
  if (isLarge) {
    return (
      <Button 
        variant="ghost" 
        className="h-auto w-full p-0 cursor-pointer touch-feedback" 
        onClick={onClick}
      >
        <div className={`w-full flex flex-col items-center justify-center p-6 rounded-xl border ${color} transition-all duration-200 hover:translate-y-[-3px] shadow-sm min-h-[140px]`}>
          <div className="mb-4 bg-white/10 p-3 rounded-full">
            {icon}
          </div>
          <h3 className="font-medium text-base mb-1">{title}</h3>
          <p className="text-xs text-muted-foreground text-center">{description}</p>
        </div>
      </Button>
    );
  }

  if (isMinimalist) {
    return (
      <Button 
        variant="ghost" 
        className="h-auto w-full p-0 cursor-pointer" 
        onClick={onClick}
      >
        <div className="w-full flex flex-col items-center p-5 rounded-lg border border-[#eaeaea] bg-white transition-all duration-200 hover:shadow-md hover:translate-y-[-2px]">
          <div className="mb-3 text-black">
            {icon}
          </div>
          <h3 className="font-medium text-sm mb-1">{title}</h3>
          <p className="text-xs text-muted-foreground text-center">{description}</p>
        </div>
      </Button>
    );
  }

  return (
    <Button 
      variant="ghost" 
      className="h-auto w-full p-0 cursor-pointer touch-feedback" 
      onClick={onClick}
    >
      <div className={`w-full flex flex-col items-center p-4 rounded-xl border ${color} transition-all duration-200 hover:translate-y-[-3px]`}>
        <div className="mb-3">
          {icon}
        </div>
        <h3 className="font-medium text-sm mb-1">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </Button>
  );
};

interface QuickActionTilesProps {
  mobileLargeTiles?: boolean;
}

export default function QuickActionTiles({ mobileLargeTiles = false }: QuickActionTilesProps) {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const iconSize = mobileLargeTiles ? 28 : (isMobile ? 20 : 24);

  const actions = [
    {
      icon: <IndianRupee size={iconSize} className={isMobile ? "text-green-500" : "text-black"} />,
      title: "Record Payment",
      description: "Record tenant payments",
      color: "border-green-500/20 bg-green-500/5",
      onClick: () => navigate("/tenant-fees")
    },
    {
      icon: <User size={iconSize} className={isMobile ? "text-blue-500" : "text-black"} />,
      title: "View Tenants",
      description: "See all tenants",
      color: "border-blue-500/20 bg-blue-500/5",
      onClick: () => navigate("/tenants")
    },
    {
      icon: <DoorOpen size={iconSize} className={isMobile ? "text-amber-500" : "text-black"} />,
      title: "Manage Rooms",
      description: "Update room status",
      color: "border-amber-500/20 bg-amber-500/5",
      onClick: () => navigate("/rooms")
    },
    {
      icon: <Wrench size={iconSize} className={isMobile ? "text-purple-500" : "text-black"} />,
      title: "Maintenance",
      description: "Log maintenance requests",
      color: "border-purple-500/20 bg-purple-500/5",
      onClick: () => navigate("/maintenance")
    },
    {
      icon: <Package size={iconSize} className={isMobile ? "text-indigo-500" : "text-black"} />,
      title: "Inventory",
      description: "Manage inventory items",
      color: "border-indigo-500/20 bg-indigo-500/5",
      onClick: () => navigate("/inventory")
    },
    {
      icon: <AlertTriangle size={iconSize} className={isMobile ? "text-red-500" : "text-black"} />,
      title: "Complaints",
      description: "Handle tenant issues",
      color: "border-red-500/20 bg-red-500/5",
      onClick: () => navigate("/maintenance")
    }
  ];

  const mobileExtraActions = mobileLargeTiles ? [
    {
      icon: <UserPlus size={iconSize} className="text-teal-500" />,
      title: "Add Tenant",
      description: "Register new tenant",
      color: "border-teal-500/20 bg-teal-500/5",
      onClick: () => navigate("/tenants?action=add")
    },
    {
      icon: <CalendarClock size={iconSize} className="text-orange-500" />,
      title: "Leaves & Outings",
      description: "Manage absences",
      color: "border-orange-500/20 bg-orange-500/5",
      onClick: () => navigate("/outings")
    },
    {
      icon: <Clipboard size={iconSize} className="text-emerald-500" />,
      title: "Mess Management",
      description: "Food & menu planning",
      color: "border-emerald-500/20 bg-emerald-500/5",
      onClick: () => navigate("/mess")
    },
    {
      icon: <Settings size={iconSize} className="text-gray-500" />,
      title: "Settings",
      description: "Configure system",
      color: "border-gray-500/20 bg-gray-500/5",
      onClick: () => navigate("/settings")
    }
  ] : [];

  const allActions = mobileLargeTiles ? [...actions, ...mobileExtraActions] : actions;

  return (
    <div className={`grid ${mobileLargeTiles ? 'grid-cols-1' : (isMobile ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-3 md:grid-cols-6')} gap-4`}>
      {allActions.map((action, index) => (
        <QuickActionTile 
          key={index} 
          {...action} 
          isLarge={mobileLargeTiles} 
          isMinimalist={!isMobile && !mobileLargeTiles} 
        />
      ))}
    </div>
  );
}
