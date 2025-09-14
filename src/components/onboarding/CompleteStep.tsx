
import React from "react";
import { Button } from "@/components/ui/button";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { CheckCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function CompleteStep() {
  const { profile, completeOnboarding, prevStep } = useOnboarding();

  const setupSteps = [
    {
      title: "Add Tenants",
      description: "Create profiles for current and new tenants",
    },
    {
      title: "Configure Rooms",
      description: "Set up rooms, pricing, and availability",
    },
    {
      title: "Set Payment Schedule",
      description: "Define when and how payments are processed",
    },
    {
      title: "Customize Property Settings",
      description: "Personalize your property management system",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h1 className="text-2xl font-bold mb-2">You're all set!</h1>
        <p className="text-muted-foreground">
          Congratulations {profile.firstName}, your account has been created successfully.
        </p>
      </div>

      <Card className="mb-8 border-dashed">
        <CardContent className="p-6">
          <div className="mb-4">
            <h2 className="text-lg font-medium">Property Summary</h2>
            <p className="text-sm text-muted-foreground">Review your information</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <span className="text-sm text-muted-foreground">Property Name</span>
                <p className="font-medium">{profile.propertyName}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Property Type</span>
                <p className="font-medium capitalize">{profile.propertyType}</p>
              </div>
              {profile.totalRooms && (
                <div>
                  <span className="text-sm text-muted-foreground">Total Rooms</span>
                  <p className="font-medium">{profile.totalRooms}</p>
                </div>
              )}
            </div>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm text-muted-foreground">Your Name</span>
                <p className="font-medium">{profile.firstName} {profile.lastName}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Email</span>
                <p className="font-medium">{profile.email}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Role</span>
                <p className="font-medium capitalize">{profile.role}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mb-8">
        <h2 className="text-lg font-medium mb-4">What's Next?</h2>
        <div className="space-y-3">
          {setupSteps.map((step, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="bg-muted rounded-full h-6 w-6 flex items-center justify-center text-xs font-medium">
                {index + 1}
              </div>
              <div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={prevStep}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button 
          onClick={completeOnboarding}
          className="gap-2"
        >
          Go to Dashboard 
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
