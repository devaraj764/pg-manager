
import React from "react";
import { Button } from "@/components/ui/button";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { 
  Home, 
  Building, 
  Hotel, 
  Warehouse, 
  ArrowRight, 
  ArrowLeft,
  BedDouble
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PropertyStep() {
  const { profile, updateProfile, nextStep, prevStep } = useOnboarding();

  const propertyTypes = [
    {
      id: "pg",
      title: "Paying Guest (PG)",
      description: "A housing solution with shared facilities and services.",
      icon: <BedDouble className="h-6 w-6" />,
    },
    {
      id: "hostel",
      title: "Hostel",
      description: "Accommodations typically for students with shared rooms.",
      icon: <Building className="h-6 w-6" />,
    },
    {
      id: "apartments",
      title: "Apartments",
      description: "Multiple residential units within a single building.",
      icon: <Home className="h-6 w-6" />,
    },
    {
      id: "hotel",
      title: "Hotel",
      description: "Temporary lodging with short-term stays and services.",
      icon: <Hotel className="h-6 w-6" />,
    },
    {
      id: "other",
      title: "Other Property",
      description: "Custom property type not listed above.",
      icon: <Warehouse className="h-6 w-6" />,
    },
  ];

  const handleContinue = () => {
    nextStep();
  };

  const isButtonDisabled = !profile.propertyName || !profile.propertyType;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Tell us about your property</h1>

      <div className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Property Details</h2>
          <div className="space-y-2">
            <Label htmlFor="propertyName">Property Name</Label>
            <Input 
              id="propertyName" 
              value={profile.propertyName} 
              onChange={(e) => updateProfile({ propertyName: e.target.value })}
              placeholder="Enter your property name"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="totalRooms">Total Rooms (Optional)</Label>
              <Input 
                id="totalRooms" 
                type="number"
                value={profile.totalRooms || ''} 
                onChange={(e) => updateProfile({ totalRooms: parseInt(e.target.value) || undefined })}
                placeholder="e.g., 20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="floors">Number of Floors (Optional)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select number of floors" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((floor) => (
                    <SelectItem key={floor} value={floor.toString()}>
                      {floor} {floor === 1 ? 'Floor' : 'Floors'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-medium">Property Type</h2>
          <p className="text-sm text-muted-foreground">
            Select which best describes your property. This helps us customize the features you'll need.
          </p>
          
          <RadioGroup 
            value={profile.propertyType} 
            onValueChange={(value) => updateProfile({ propertyType: value })}
            className="grid grid-cols-1 gap-4"
          >
            {propertyTypes.map((type) => (
              <Label
                key={type.id}
                htmlFor={type.id}
                className="cursor-pointer"
              >
                <Card 
                  className={`border ${
                    profile.propertyType === type.id 
                      ? "border-primary bg-primary/5" 
                      : "border-border"
                  } hover:border-primary/50 transition-all`}
                >
                  <CardContent className="p-4 flex items-start gap-4">
                    <RadioGroupItem 
                      value={type.id} 
                      id={type.id} 
                      className="mt-1"
                    />
                    <div className="p-2 bg-primary/10 rounded-full">
                      {type.icon}
                    </div>
                    <div>
                      <h3 className="font-medium">{type.title}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </Label>
            ))}
          </RadioGroup>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <Button 
          variant="outline" 
          onClick={prevStep}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button 
          onClick={handleContinue}
          disabled={isButtonDisabled}
          className="gap-2"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
