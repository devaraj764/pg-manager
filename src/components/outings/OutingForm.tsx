
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";

const formSchema = z.object({
  tenantName: z.string().min(2, {
    message: "Tenant name must be at least 2 characters.",
  }),
  purpose: z.string().min(2, {
    message: "Purpose must be at least 2 characters.",
  }),
  date: z.date({
    required_error: "A date is required.",
  }),
  expectedReturnTime: z.string().min(5, {
    message: "Expected return time is required",
  }),
  actualReturnTime: z.string().optional(),
  notes: z.string().optional(),
  tenantId: z.number().optional(), // Add tenantId to schema
});

export interface OutingFormData extends z.infer<typeof formSchema> {}

export interface OutingFormProps {
  onSubmit: (data: OutingFormData) => void;
  onCancel?: () => void;
  defaultTenantName?: string; // Add defaultTenantName prop
}

const OutingForm: React.FC<OutingFormProps> = ({ onSubmit, onCancel, defaultTenantName }) => {
  const form = useForm<OutingFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tenantName: defaultTenantName || "",
      purpose: "",
      date: new Date(),
      expectedReturnTime: "22:00",
      actualReturnTime: "",
      notes: "",
    },
  });

  function onSubmitHandler(values: OutingFormData) {
    onSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmitHandler)} className="space-y-8">
        <FormField
          control={form.control}
          name="tenantName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tenant Name</FormLabel>
              <FormControl>
                <Input placeholder="Tenant's Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="purpose"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Purpose</FormLabel>
              <FormControl>
                <Input placeholder="Purpose of outing" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Date of Outing</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-[240px] pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("2020-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="expectedReturnTime"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expected Return Time</FormLabel>
              <FormControl>
                <Input type="time" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="actualReturnTime"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Actual Return Time (Optional)</FormLabel>
              <FormControl>
                <Input type="time" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any additional notes about the outing"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Additional information or comments about the outing.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2">
          {onCancel && (
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button type="submit">Submit</Button>
        </div>
      </form>
    </Form>
  );
};

export default OutingForm;
