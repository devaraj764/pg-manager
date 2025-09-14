
import React from "react";
import { Outlet } from "react-router-dom";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Building, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useMediaQuery } from "@/hooks/use-media-query";

export default function OnboardingLayout() {
  const { currentStep, totalSteps, completedSteps, skipOnboarding } = useOnboarding();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border py-4 px-6 flex justify-between items-center bg-white">
        <div className="flex items-center gap-2">
          <Building className="h-6 w-6" />
          <span className="font-semibold text-lg">PG Manager</span>
        </div>
        
        <Button variant="ghost" onClick={skipOnboarding} className="text-sm">
          Skip Setup
        </Button>
      </header>

      {/* Progress Bar */}
      <div className="relative h-1 bg-muted">
        <div 
          className="absolute top-0 left-0 h-full bg-primary transition-all duration-300 ease-in-out" 
          style={{ width: `${progress}%` }} 
        />
      </div>

      {/* Main Content */}
      <div className="container max-w-5xl mx-auto py-8 px-4 md:py-12 md:px-6">
        {/* Progress Indicators for desktop */}
        {!isMobile && (
          <div className="hidden md:flex justify-between mb-10 relative">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <div key={index} className="flex flex-col items-center relative z-10">
                <div 
                  className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                    currentStep > index + 1 || completedSteps.includes(index + 1)
                      ? "bg-primary text-primary-foreground" 
                      : currentStep === index + 1
                      ? "border-2 border-primary bg-white text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {currentStep > index + 1 || completedSteps.includes(index + 1) ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <span className="text-xs mt-2 font-medium">
                  {index === 0 ? "Welcome" : 
                   index === 1 ? "Your Role" : 
                   index === 2 ? "Property Details" : 
                   "Finish Setup"}
                </span>
              </div>
            ))}
            
            {/* Connecting Line */}
            <div className="absolute top-5 left-0 right-0 h-[2px] bg-muted -z-0" />
          </div>
        )}
        
        <main className="animate-fade-in">
          <Outlet />
        </main>
      </div>
      
      {/* Mobile Step Indicator Dialog */}
      {isMobile && (
        <Dialog open={false}>
          <DialogContent className="p-6 max-w-sm mx-auto">
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-semibold">Setup Progress</h3>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              {Array.from({ length: totalSteps }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div 
                    className={`h-8 w-8 rounded-full flex items-center justify-center ${
                      currentStep > index + 1 || completedSteps.includes(index + 1)
                        ? "bg-primary text-primary-foreground" 
                        : currentStep === index + 1
                        ? "border-2 border-primary bg-white text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {currentStep > index + 1 || completedSteps.includes(index + 1) ? (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className="text-sm">
                    {index === 0 ? "Welcome" : 
                     index === 1 ? "Your Role" : 
                     index === 2 ? "Property Details" : 
                     "Finish Setup"}
                  </span>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
