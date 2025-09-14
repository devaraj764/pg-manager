
import React from "react";
import { Button } from "@/components/ui/button";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Building, Users, Clipboard, ArrowRight, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { UserRole } from "@/contexts/OnboardingContext";

export default function RoleStep() {
  const { profile, updateProfile, nextStep, prevStep } = useOnboarding();

  const handleRoleSelect = (role: UserRole) => {
    updateProfile({ role });
  };

  const roles = [
    {
      id: "owner",
      title: "Property Owner",
      description: "You own the property and need complete access to all features.",
      icon: <Building className="h-6 w-6" />,
    },
    {
      id: "manager",
      title: "Property Manager",
      description: "You manage the property operations on behalf of the owner.",
      icon: <Clipboard className="h-6 w-6" />,
    },
    {
      id: "staff",
      title: "Staff Member",
      description: "You help with day-to-day operations and specific responsibilities.",
      icon: <Users className="h-6 w-6" />,
    },
  ];

  const handleContinue = () => {
    nextStep();
  };

  const isButtonDisabled = !profile.firstName || !profile.lastName || !profile.email;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Tell us about yourself</h1>

      <div className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Your Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input 
                id="firstName" 
                value={profile.firstName} 
                onChange={(e) => updateProfile({ firstName: e.target.value })}
                placeholder="Enter your first name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input 
                id="lastName" 
                value={profile.lastName} 
                onChange={(e) => updateProfile({ lastName: e.target.value })}
                placeholder="Enter your last name"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input 
              id="email" 
              type="email"
              value={profile.email} 
              onChange={(e) => updateProfile({ email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-medium">Your Role</h2>
          <p className="text-sm text-muted-foreground">
            Select which best describes your role. This will help us tailor the experience for you.
          </p>
          
          <RadioGroup 
            value={profile.role} 
            onValueChange={(value) => handleRoleSelect(value as UserRole)}
            className="grid grid-cols-1 gap-4"
          >
            {roles.map((role) => (
              <Label
                key={role.id}
                htmlFor={role.id}
                className="cursor-pointer"
              >
                <Card 
                  className={`border ${
                    profile.role === role.id 
                      ? "border-primary bg-primary/5" 
                      : "border-border"
                  } hover:border-primary/50 transition-all`}
                >
                  <CardContent className="p-4 flex items-start gap-4">
                    <RadioGroupItem 
                      value={role.id} 
                      id={role.id} 
                      className="mt-1"
                    />
                    <div className="p-2 bg-primary/10 rounded-full">
                      {role.icon}
                    </div>
                    <div>
                      <h3 className="font-medium">{role.title}</h3>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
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
