
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { TenantFee, PaymentMethod } from "@/types/finances";
import { Check, IndianRupee, Send, Receipt } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

const PaymentFormSchema = z.object({
  amount: z.string().min(1, "Amount is required"),
  method: z.enum(["cash", "upi", "bank_transfer", "other"], {
    required_error: "Please select a payment method",
  }),
  reference: z.string().optional(),
  notes: z.string().optional(),
  sendInvoice: z.boolean().default(false),
  invoiceEmail: z.string().email("Please enter a valid email").optional()
    .or(z.string().length(0)), // Allow empty string
});

type PaymentFormValues = z.infer<typeof PaymentFormSchema>;

interface RecordTenantPaymentFormProps {
  tenant: TenantFee;
  onSubmit: (tenantId: number, values: PaymentFormValues) => void;
  onCancel: () => void;
}

export function RecordTenantPaymentForm({
  tenant,
  onSubmit,
  onCancel,
}: RecordTenantPaymentFormProps) {
  const [sendInvoice, setSendInvoice] = useState(false);

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(PaymentFormSchema),
    defaultValues: {
      amount: tenant.pendingAmount.toString(),
      method: "cash",
      reference: "",
      notes: "",
      sendInvoice: false,
      invoiceEmail: "",
    },
  });

  const handleFormSubmit = (values: PaymentFormValues) => {
    onSubmit(tenant.tenantId, values);
  };

  const handleSendInvoiceChange = (checked: boolean) => {
    setSendInvoice(checked);
    form.setValue("sendInvoice", checked);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium">{tenant.name}</h3>
            <p className="text-sm text-muted-foreground">{tenant.room}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Outstanding</p>
            <p className="font-semibold">₹{tenant.pendingAmount.toLocaleString('en-IN')}</p>
          </div>
        </div>

        <Separator />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Payment Amount</FormLabel>
              <FormControl>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="Amount"
                    className="pl-9"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="method"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Payment Method</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="reference"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Reference / Transaction ID</FormLabel>
              <FormControl>
                <Input
                  placeholder="Optional reference number"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                UPI ID, transaction reference, or receipt number
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="sendInvoice"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>Send Invoice</FormLabel>
                <FormDescription>
                  Send payment receipt to tenant via email
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked);
                    handleSendInvoiceChange(checked);
                  }}
                />
              </FormControl>
            </FormItem>
          )}
        />

        {sendInvoice && (
          <FormField
            control={form.control}
            name="invoiceEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="tenant@example.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Add any additional notes about this payment"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="gap-2">
            <Check className="h-4 w-4" />
            Record Payment
          </Button>
        </div>
      </form>
    </Form>
  );
}
