
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { 
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

interface FinancialSettingsStepProps {
  data: {
    defaultRent: number;
    rentFrequency: string;
    includesFood: boolean;
    includesUtilities: boolean;
    securityDeposit: number;
  };
  onChange: (data: Partial<FinancialSettingsStepProps["data"]>) => void;
  onNext: () => void;
  onBack: () => void;
}

const formSchema = z.object({
  defaultRent: z.number().min(0, "Rent cannot be negative"),
  rentFrequency: z.string(),
  includesFood: z.boolean(),
  includesUtilities: z.boolean(),
  securityDeposit: z.number().min(0, "Security deposit cannot be negative"),
});

export function FinancialSettingsStep({
  data,
  onChange,
  onNext,
  onBack
}: FinancialSettingsStepProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      defaultRent: data.defaultRent || 0,
      rentFrequency: data.rentFrequency || "monthly",
      includesFood: data.includesFood || false,
      includesUtilities: data.includesUtilities || false,
      securityDeposit: data.securityDeposit || 0,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onChange(values);
    onNext();
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Financial Settings</h2>
        <p className="text-muted-foreground">
          Set up default financial settings for your property
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="defaultRent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Default Rent Amount (₹)</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      min={0}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                      value={field.value}
                    />
                  </FormControl>
                  <FormDescription>
                    Base rent amount for new tenants
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="rentFrequency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rent Collection Frequency</FormLabel>
                  <Select 
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="biannual">Bi-annual</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    How often you collect rent from tenants
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="securityDeposit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Security Deposit (₹)</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      min={0}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                      value={field.value}
                    />
                  </FormControl>
                  <FormDescription>
                    Default security deposit amount for new tenants
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <h3 className="text-lg font-medium pt-4">Included Services</h3>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="includesFood"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">
                      Food/Meals Included
                    </FormLabel>
                    <FormDescription>
                      Meals are included in the rent
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="includesUtilities"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">
                      Utilities Included
                    </FormLabel>
                    <FormDescription>
                      Electricity, water and other utilities are included in the rent
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button 
              type="button"
              variant="outline"
              onClick={onBack}
            >
              Back
            </Button>
            <Button type="submit">
              Continue
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
