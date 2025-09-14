
import React from "react";
import { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface OnboardingStepProps {
  title: string;
  icon: LucideIcon;
  isActive: boolean;
  isCompleted: boolean;
}

export function OnboardingStep({
  title,
  icon: Icon,
  isActive,
  isCompleted
}: OnboardingStepProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center min-w-[90px] px-2",
        isActive ? "opacity-100" : "opacity-70"
      )}
    >
      <div
        className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors",
          isCompleted 
            ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300" 
            : isActive 
              ? "bg-primary text-primary-foreground" 
              : "bg-muted text-muted-foreground"
        )}
      >
        {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
      </div>
      <span className="text-xs text-center font-medium">{title}</span>
    </div>
  );
}
