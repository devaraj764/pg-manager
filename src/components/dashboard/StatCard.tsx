import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  onClick?: () => void;
  iconBackground?: string;
}

export default function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  description, 
  trend, 
  className,
  onClick,
  iconBackground
}: StatCardProps) {
  const isMobile = useIsMobile();
  
  if (isMobile) {
    return (
      <Card 
        className={cn(
          "overflow-hidden stat-card transition-all duration-200",
          "touch-feedback shadow-sm",
          onClick && "cursor-pointer",
          className
        )}
        onClick={onClick}
      >
        <CardContent className="p-4 flex flex-col gap-2">
          <div className="flex items-center">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                {title}
              </p>
              <h3 className="text-lg font-bold">
                {value}
              </h3>
              {description && (
                <p className="text-xs text-muted-foreground">
                  {description}
                </p>
              )}
              {trend && (
                <div className="flex items-center mt-2">
                  <span className={cn(
                    "text-xs font-medium flex items-center",
                    trend.isPositive ? "text-green-600" : "text-red-600"
                  )}>
                    {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">vs last month</span>
                </div>
              )}
            </div>
            <div className={cn(
              "p-2.5 rounded-full ml-auto", 
              iconBackground || "bg-muted"
            )}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card 
      className={cn(
        "overflow-hidden transition-all duration-200 border border-[#eaeaea] bg-[#fcfcfc] hover:shadow-md",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              {title}
            </p>
            <h3 className="text-3xl font-bold tracking-tight">
              {value}
            </h3>
            {description && (
              <p className="text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          <div className={cn(
            "p-3 rounded-full", 
            iconBackground || "bg-black/5 text-black"
          )}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
        
        {trend && (
          <div className="flex items-center mt-4 pt-4 border-t border-[#eaeaea]">
            <span className={cn(
              "text-sm font-medium flex items-center",
              trend.isPositive ? "text-green-600" : "text-red-600"
            )}>
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
            </span>
            <span className="text-sm text-muted-foreground ml-1">compared to last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
