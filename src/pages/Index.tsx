
import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingComplete = localStorage.getItem("onboardingComplete");
    if (onboardingComplete === "true") {
      navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border py-4 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Building className="h-6 w-6" />
            <span className="font-semibold text-lg">PG Manager</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/onboarding">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Manage Your <span className="text-primary">Property</span> with Ease
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            A complete management solution for PGs, hostels, and rental properties
            in India. Streamline operations, manage tenants, and track finances.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="gap-2">
              <Link to="/onboarding">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/login">
                Login to Your Account
              </Link>
            </Button>
          </div>
        </div>
      </main>
      
      <footer className="border-t border-border py-6 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 PG Manager. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
