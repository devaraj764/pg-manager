
import React, { createContext, useContext, useState, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

export type UserRole = "owner" | "manager" | "staff";

export type UserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  propertyName: string;
  propertyType: string;
  totalRooms?: number;
};

type OnboardingContextType = {
  currentStep: number;
  totalSteps: number;
  profile: UserProfile;
  completedSteps: number[];
  updateProfile: (data: Partial<UserProfile>) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  completeOnboarding: () => void;
  skipOnboarding: () => void;
};

const defaultProfile: UserProfile = {
  firstName: "",
  lastName: "",
  email: "",
  role: "owner",
  propertyName: "",
  propertyType: "pg",
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

interface OnboardingProviderProps {
  children: ReactNode;
}

export const OnboardingProvider = ({ children }: OnboardingProviderProps) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const totalSteps = 4;

  const updateProfile = (data: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCompletedSteps(prev => {
        if (!prev.includes(currentStep)) {
          return [...prev, currentStep];
        }
        return prev;
      });
      setCurrentStep(prev => prev + 1);
      
      // Navigate to the correct route based on step number
      if (currentStep === 1) {
        navigate("/onboarding/role");
      } else if (currentStep === 2) {
        navigate("/onboarding/property");
      } else if (currentStep === 3) {
        navigate("/onboarding/complete");
      }
    } else {
      completeOnboarding();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      
      // Navigate to the correct route based on step number
      if (currentStep === 2) {
        navigate("/onboarding");
      } else if (currentStep === 3) {
        navigate("/onboarding/role");
      } else if (currentStep === 4) {
        navigate("/onboarding/property");
      }
    }
  };

  const goToStep = (step: number) => {
    if (step > 0 && step <= totalSteps) {
      setCurrentStep(step);
      
      // Navigate to the correct route based on step number
      if (step === 1) {
        navigate("/onboarding");
      } else if (step === 2) {
        navigate("/onboarding/role");
      } else if (step === 3) {
        navigate("/onboarding/property");
      } else if (step === 4) {
        navigate("/onboarding/complete");
      }
    }
  };

  const completeOnboarding = () => {
    // In a real app, you'd save this data to backend/localStorage
    localStorage.setItem('onboardingComplete', 'true');
    localStorage.setItem('userProfile', JSON.stringify(profile));
    
    // Redirect to dashboard after completion
    navigate('/dashboard');
  };

  const skipOnboarding = () => {
    localStorage.setItem('onboardingComplete', 'true');
    navigate('/dashboard');
  };

  return (
    <OnboardingContext.Provider
      value={{
        currentStep,
        totalSteps,
        profile,
        completedSteps,
        updateProfile,
        nextStep,
        prevStep,
        goToStep,
        completeOnboarding,
        skipOnboarding,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
};
