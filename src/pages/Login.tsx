import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { Building, EyeIcon, EyeOffIcon, KeyRound, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { generateCsrfToken, storeCSRFToken } from "@/lib/security";

// Login form schema with validation
const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Please enter a valid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
  rememberMe: z.boolean().optional(),
});

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [rateLimitReset, setRateLimitReset] = useState<number | null>(null);
  
  // Initialize form with react-hook-form and zod validation
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });
  
  // Get return URL from query params
  const returnTo = new URLSearchParams(location.search).get("returnTo") || "/dashboard";
  
  // Generate and store CSRF token on component mount
  useEffect(() => {
    const csrfToken = generateCsrfToken();
    storeCSRFToken(csrfToken);
  }, []);
  
  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      navigate(returnTo);
    }
  }, [isAuthenticated, isLoading, navigate, returnTo]);
  
  // Handle rate limiting
  useEffect(() => {
    if (isRateLimited && rateLimitReset) {
      const interval = setInterval(() => {
        const now = Date.now();
        if (now >= rateLimitReset) {
          setIsRateLimited(false);
          setRateLimitReset(null);
          setLoginAttempts(0);
          clearInterval(interval);
        }
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [isRateLimited, rateLimitReset]);
  
  // Handle form submission
  const onSubmit = async (values: z.infer<typeof loginSchema>) => {
    // Rate limiting check
    if (isRateLimited) {
      const secondsLeft = rateLimitReset ? Math.ceil((rateLimitReset - Date.now()) / 1000) : 0;
      toast.error(`Too many login attempts. Please try again in ${secondsLeft} seconds.`);
      return;
    }
    
    try {
      const success = await login(values.email, values.password, values.rememberMe);
      
      if (success) {
        // Reset counter on successful login
        setLoginAttempts(0);
        toast.success("Login successful");
        navigate(returnTo);
      } else {
        // Increment attempt counter
        const newAttemptCount = loginAttempts + 1;
        setLoginAttempts(newAttemptCount);
        
        // Apply rate limiting after 5 failed attempts
        if (newAttemptCount >= 5) {
          const resetTime = Date.now() + 60000; // 1 minute lockout
          setIsRateLimited(true);
          setRateLimitReset(resetTime);
          toast.error("Too many failed login attempts. Please try again in 1 minute.");
        } else {
          toast.error(`Invalid email or password. Attempts: ${newAttemptCount}/5`);
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An error occurred during login. Please try again.");
    }
  };
  
  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/30 border-t-primary"></div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-primary/10 p-3">
              <Building className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">PG Manager</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Secure login to manage your PG properties
          </p>
        </div>
        
        <Card className="border-muted/40 shadow-lg">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <UserRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input 
                            placeholder="youremail@example.com" 
                            className="pl-10" 
                            {...field} 
                            autoComplete="email"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            type={showPassword ? "text" : "password"}
                            className="pl-10"
                            {...field}
                            autoComplete="current-password"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-1 top-1 h-8 w-8 p-0"
                            onClick={togglePasswordVisibility}
                          >
                            {showPassword ? (
                              <EyeOffIcon className="h-4 w-4" />
                            ) : (
                              <EyeIcon className="h-4 w-4" />
                            )}
                            <span className="sr-only">
                              {showPassword ? "Hide password" : "Show password"}
                            </span>
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex items-center justify-between">
                  <FormField
                    control={form.control}
                    name="rememberMe"
                    render={({ field }) => (
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="rememberMe"
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                        <label
                          htmlFor="rememberMe"
                          className="text-sm font-medium text-muted-foreground cursor-pointer"
                        >
                          Remember me
                        </label>
                      </div>
                    )}
                  />
                  
                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading || isRateLimited}
                >
                  {isLoading ? "Signing In..." : "Sign In"}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 border-t bg-muted/10 p-6">
            <div className="flex items-center text-xs text-muted-foreground">
              <ShieldCheck className="mr-2 h-4 w-4" />
              <span>
                This login is protected with enterprise-grade security
              </span>
            </div>
          </CardFooter>
        </Card>
        
        <div className="mt-4 text-center text-sm text-muted-foreground">
          <p>Demo Accounts: 
            <span className="font-medium text-foreground ml-1">admin@example.com / admin123</span>
            <span className="mx-1">or</span>
            <span className="font-medium text-foreground">manager@example.com / manager123</span>
          </p>
        </div>
      </div>
    </div>
  );
}
