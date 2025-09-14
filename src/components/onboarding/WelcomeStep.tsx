
import React from "react";
import { Button } from "@/components/ui/button";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Building, Users, DoorOpen, Settings, ArrowRight, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useMediaQuery } from "@/hooks/use-media-query";

export default function WelcomeStep() {
  const { nextStep } = useOnboarding();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const features = [
    {
      title: "Tenant Management",
      description: "Maintain tenant records, manage rent collections, and track tenant history.",
      icon: <Users className="h-6 w-6" />,
    },
    {
      title: "Room Management",
      description: "Track room occupancy, maintenance requests, and room inventory.",
      icon: <DoorOpen className="h-6 w-6" />,
    },
    {
      title: "Property Operations",
      description: "Manage finances, food services, and day-to-day operations.",
      icon: <Building className="h-6 w-6" />,
    },
    {
      title: "Customizable Settings",
      description: "Configure the system to match your property management needs.",
      icon: <Settings className="h-6 w-6" />,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <Rocket className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Welcome to PG Manager</h1>
        <p className="text-muted-foreground">
          Let's get you set up to start managing your property efficiently
        </p>
      </div>

      <div className={`grid ${isMobile ? 'grid-cols-1 gap-4' : 'grid-cols-2 gap-6'} mb-8`}>
        {features.map((feature, index) => (
          <Card key={index} className="border border-border hover:border-primary/20 transition-all h-full">
            <CardContent className="p-6">
              <div className="flex gap-4 items-start">
                <div className="p-2 bg-primary/10 rounded-full">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-sm text-muted-foreground text-center mb-6">
        Setting up your account takes less than 5 minutes. Let's create your profile and configure
        your property management system.
      </p>

      <div className="flex justify-center">
        <Button 
          onClick={nextStep}
          size="lg" 
          className="gap-2"
        >
          Get Started
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
