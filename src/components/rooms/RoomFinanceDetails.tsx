import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IndianRupee, CalendarClock, Calculator, Users } from "lucide-react";

interface RoomFinanceDetailsProps {
  rent: number;
  rentFrequency: string;
  rentPerHead: boolean;
  tenantCount: number;
}

export function RoomFinanceDetails({ 
  rent, 
  rentFrequency, 
  rentPerHead,
  tenantCount
}: RoomFinanceDetailsProps) {
  const calculateMonthlyRent = () => {
    let monthlyRent = rent;
    
    // Convert to monthly equivalent
    switch (rentFrequency.toLowerCase()) {
      case "daily":
        monthlyRent = rent * 30;
        break;
      case "quarterly":
        monthlyRent = rent / 3;
        break;
      case "yearly":
      case "annual":
        monthlyRent = rent / 12;
        break;
      // For monthly, keep as is
    }
    
    // Calculate total based on per head vs total
    const totalMonthlyRent = rentPerHead ? monthlyRent * tenantCount : monthlyRent;
    
    return {
      perHeadMonthly: rentPerHead ? monthlyRent : monthlyRent / tenantCount,
      totalMonthly: totalMonthlyRent,
      totalAnnual: totalMonthlyRent * 12
    };
  };

  const rentCalculations = calculateMonthlyRent();

  const frequencyToAdjective = (frequency: string) => {
    switch (frequency.toLowerCase()) {
      case "daily": return "Daily";
      case "monthly": return "Monthly";
      case "quarterly": return "Quarterly";
      case "yearly":
      case "annual": return "Annual";
      default: return frequency;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Rent Structure</h3>
              <div className="flex items-center gap-2 text-lg font-semibold">
                <IndianRupee className="h-5 w-5 text-muted-foreground" />
                <span>₹{rent.toLocaleString('en-IN')}</span>
                <span className="text-sm font-normal text-muted-foreground">
                  {rentPerHead ? "per person" : "total"} / {frequencyToAdjective(rentFrequency).toLowerCase()}
                </span>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium mb-2">Billing Frequency</h3>
              <div className="flex items-center gap-2">
                <CalendarClock className="h-5 w-5 text-muted-foreground" />
                <span>{frequencyToAdjective(rentFrequency)}</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium mb-2">Occupancy</h3>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-muted-foreground" />
                <span>Maximum {tenantCount} {tenantCount > 1 ? "persons" : "person"}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-muted/50 p-4 rounded-lg">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              <span>Rent Calculations</span>
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span>Per Person Monthly:</span>
                <span className="font-medium">₹{Math.round(rentCalculations.perHeadMonthly).toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span>Total Monthly Rent:</span>
                <span className="font-medium">₹{Math.round(rentCalculations.totalMonthly).toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span>Total Annual Revenue:</span>
                <span className="font-medium">₹{Math.round(rentCalculations.totalAnnual).toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-border/50">
              <p className="text-xs text-muted-foreground">
                Note: These calculations are estimates based on full occupancy.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
