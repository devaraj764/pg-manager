
import React, { useEffect } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import { OnboardingProvider } from "@/contexts/OnboardingContext";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import WelcomeStep from "@/components/onboarding/WelcomeStep";
import RoleStep from "@/components/onboarding/RoleStep";
import PropertyStep from "@/components/onboarding/PropertyStep";
import CompleteStep from "@/components/onboarding/CompleteStep";

export default function Onboarding() {
  const navigate = useNavigate();

  useEffect(() => {
    // If user has already completed onboarding, redirect to dashboard
    const onboardingComplete = localStorage.getItem("onboardingComplete");
    if (onboardingComplete === "true") {
      navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <OnboardingProvider>
      <Routes>
        <Route element={<OnboardingLayout />}>
          <Route index element={<WelcomeStep />} />
          <Route path="role" element={<RoleStep />} />
          <Route path="property" element={<PropertyStep />} />
          <Route path="complete" element={<CompleteStep />} />
        </Route>
      </Routes>
    </OnboardingProvider>
  );
}
