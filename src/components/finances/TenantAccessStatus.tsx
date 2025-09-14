
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { LockIcon, UnlockIcon, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TenantAccessStatusProps {
  status?: "active" | "deactivated" | "pending";
  size?: "sm" | "md" | "lg";
}

export default function TenantAccessStatus({ 
  status = "active",
  size = "md"
}: TenantAccessStatusProps) {
  // Determine appearance based on status
  const getStatusConfig = () => {
    switch (status) {
      case "active":
        return {
          icon: UnlockIcon,
          title: "Access Active",
          description: "Tenant has full access to the building.",
          color: "text-green-500",
          bgColor: "bg-green-50"
        };
      case "deactivated":
        return {
          icon: LockIcon,
          title: "Access Deactivated",
          description: "Tenant's building access has been disabled due to outstanding payments.",
          color: "text-red-500",
          bgColor: "bg-red-50"
        };
      case "pending":
        return {
          icon: AlertTriangle,
          title: "Access Warning",
          description: "Tenant's access will be deactivated soon if payment is not received.",
          color: "text-amber-500",
          bgColor: "bg-amber-50"
        };
      default:
        return {
          icon: UnlockIcon,
          title: "Access Status",
          description: "Unknown status",
          color: "text-gray-500",
          bgColor: "bg-gray-50"
        };
    }
  };
  
  const config = getStatusConfig();
  const IconComponent = config.icon;
  
  // Size configurations
  const sizeConfig = {
    sm: {
      padding: "p-3",
      iconSize: "h-4 w-4",
      titleClass: "text-sm font-medium",
      descriptionClass: "text-xs"
    },
    md: {
      padding: "p-4",
      iconSize: "h-5 w-5",
      titleClass: "text-base font-medium",
      descriptionClass: "text-sm"
    },
    lg: {
      padding: "p-5",
      iconSize: "h-6 w-6",
      titleClass: "text-lg font-medium",
      descriptionClass: "text-base"
    }
  };
  
  const currentSize = sizeConfig[size];
  
  return (
    <div className={cn(config.bgColor, "rounded-md", currentSize.padding)}>
      <div className="flex items-start gap-3">
        <div className={cn("rounded-full p-1.5", config.bgColor, "bg-opacity-50")}>
          <IconComponent className={cn(currentSize.iconSize, config.color)} />
        </div>
        <div>
          <h4 className={cn(currentSize.titleClass, config.color)}>{config.title}</h4>
          <p className={cn(currentSize.descriptionClass, "text-muted-foreground")}>
            {config.description}
          </p>
        </div>
      </div>
    </div>
  );
}
