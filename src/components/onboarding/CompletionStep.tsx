
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

interface CompletionStepProps {
  propertyData: {
    name: string;
    type: string;
    address: string;
    city: string;
    state: string;
  };
  roomsData: any[];
  financialSettings: {
    defaultRent: number;
    rentFrequency: string;
    includesFood: boolean;
    includesUtilities: boolean;
    securityDeposit: number;
  };
  onFinish: () => void;
  onBack: () => void;
}

export function CompletionStep({
  propertyData,
  roomsData,
  financialSettings,
  onFinish,
  onBack
}: CompletionStepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300 p-4 rounded-full">
            <Check className="h-8 w-8" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold mb-2">Setup Complete!</h2>
        <p className="text-muted-foreground mb-6">
          You've successfully set up your PG property. Here's a summary of your configuration.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-medium mb-4">Property Details</h3>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Name:</dt>
                <dd className="font-medium">{propertyData.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Type:</dt>
                <dd className="font-medium capitalize">{propertyData.type}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Location:</dt>
                <dd className="font-medium">{`${propertyData.city}, ${propertyData.state}`}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Total Rooms:</dt>
                <dd className="font-medium">{roomsData.length}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-medium mb-4">Financial Settings</h3>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Default Rent:</dt>
                <dd className="font-medium">₹{financialSettings.defaultRent.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Rent Frequency:</dt>
                <dd className="font-medium capitalize">{financialSettings.rentFrequency}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Security Deposit:</dt>
                <dd className="font-medium">₹{financialSettings.securityDeposit.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Includes Food:</dt>
                <dd className="font-medium">{financialSettings.includesFood ? 'Yes' : 'No'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Includes Utilities:</dt>
                <dd className="font-medium">{financialSettings.includesUtilities ? 'Yes' : 'No'}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>
      
      <div className="border rounded-lg p-4 bg-muted/30 mt-6">
        <h3 className="font-medium mb-2">Next Steps</h3>
        <ul className="space-y-2">
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-500 mt-0.5" />
            <span>Add tenants to your property</span>
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-500 mt-0.5" />
            <span>Record financial transactions</span>
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-500 mt-0.5" />
            <span>Set up maintenance schedules</span>
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-500 mt-0.5" />
            <span>Create tenant agreements</span>
          </li>
        </ul>
      </div>
      
      <div className="flex justify-end gap-3 pt-4">
        <Button 
          variant="outline"
          onClick={onBack}
        >
          Back
        </Button>
        <Button onClick={onFinish} className="bg-green-600 hover:bg-green-700">
          Finish Setup & Go to Dashboard
        </Button>
      </div>
    </div>
  );
}
