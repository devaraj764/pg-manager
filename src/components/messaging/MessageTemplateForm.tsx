
import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { MessageTemplate } from "./MessageTemplates";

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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DialogFooter } from "@/components/ui/dialog";

const templateSchema = z.object({
  title: z.string().min(3, {
    message: "Title must be at least 3 characters.",
  }),
  content: z.string().min(10, {
    message: "Message content must be at least 10 characters.",
  }),
  category: z.enum(['maintenance', 'announcement', 'payment', 'mess', 'holiday', 'other'], {
    required_error: "Please select a category.",
  }),
});

export type TemplateFormData = z.infer<typeof templateSchema>;

interface MessageTemplateFormProps {
  onSubmit: (data: TemplateFormData) => void;
  onCancel: () => void;
  defaultValues?: Partial<TemplateFormData>;
  isEditing?: boolean;
}

export function MessageTemplateForm({ 
  onSubmit, 
  onCancel, 
  defaultValues,
  isEditing = false 
}: MessageTemplateFormProps) {
  const form = useForm<TemplateFormData>({
    resolver: zodResolver(templateSchema),
    defaultValues: defaultValues || {
      title: "",
      content: "",
      category: "announcement",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Template Title</FormLabel>
              <FormControl>
                <Input placeholder="E.g., Maintenance Announcement" {...field} />
              </FormControl>
              <FormDescription>
                A descriptive name for your message template
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="announcement">Announcement</SelectItem>
                  <SelectItem value="payment">Payment Reminder</SelectItem>
                  <SelectItem value="mess">Mess Update</SelectItem>
                  <SelectItem value="holiday">Holiday Notice</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                Categorize your template for easier organization
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message Content</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Enter your message template here..." 
                  className="min-h-[200px] resize-none"
                  {...field} 
                />
              </FormControl>
              <FormDescription>
                Use {"{tenant_name}"} to automatically include the tenant's name
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {isEditing ? "Update Template" : "Save Template"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
