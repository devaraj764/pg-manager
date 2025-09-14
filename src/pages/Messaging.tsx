
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageTemplate,
  MessageTemplates,
} from "@/components/messaging/MessageTemplates";
import { MessageTemplateForm, TemplateFormData } from "@/components/messaging/MessageTemplateForm";
import {
  TenantMessageComposer,
  Tenant as MessageTenant,
} from "@/components/messaging/TenantMessageComposer";
import { Button } from "@/components/ui/button";
import { Plus, Send, ListChecks, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { v4 as uuidv4 } from "uuid";

// Example templates
const defaultTemplates: MessageTemplate[] = [
  {
    id: "1",
    title: "Maintenance Notification",
    content: "Dear {tenant_name},\n\nWe would like to inform you that there will be maintenance work in the building on [DATE] from [TIME] to [TIME]. During this period, there may be temporary disruptions to water/electricity. We apologize for any inconvenience caused.\n\nRegards,\nPG Management",
    category: "maintenance",
    usage: 12,
  },
  {
    id: "2",
    title: "Rent Payment Reminder",
    content: "Dear {tenant_name},\n\nThis is a friendly reminder that your rent payment of [AMOUNT] is due on [DATE]. Please ensure that the payment is made on time to avoid any late fees.\n\nRegards,\nPG Management",
    category: "payment",
    usage: 24,
  },
  {
    id: "3",
    title: "No Mess Service Notification",
    content: "Dear {tenant_name},\n\nPlease note that there will be no mess service on [DATE] due to [REASON]. We apologize for any inconvenience caused and normal service will resume on [NEXT DATE].\n\nRegards,\nPG Management",
    category: "mess",
    usage: 5,
  },
  {
    id: "4",
    title: "Holiday Notification",
    content: "Dear {tenant_name},\n\nWe would like to inform you that our PG facility will be operating with limited staff during the upcoming [HOLIDAY] from [START DATE] to [END DATE]. Essential services will be maintained, but administrative offices will be closed.\n\nRegards,\nPG Management",
    category: "holiday",
    usage: 3,
  },
  {
    id: "5",
    title: "New Facility Announcement",
    content: "Dear {tenant_name},\n\nWe are pleased to announce that we have added a new [FACILITY NAME] to our PG. This will be available for all residents starting from [DATE]. We hope you enjoy this new addition.\n\nRegards,\nPG Management",
    category: "announcement",
    usage: 2,
  },
];

// Example tenants
const dummyTenants: MessageTenant[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+919876543210",
    property: "Main Building",
    unit: "Room 101",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+919876543211",
    property: "Main Building",
    unit: "Room 102",
  },
  {
    id: 3,
    name: "Robert Johnson",
    email: "robert.johnson@example.com",
    phone: "+919876543212",
    property: "Annex Building",
    unit: "Room 201",
  },
  {
    id: 4,
    name: "Lisa Brown",
    email: "lisa.brown@example.com",
    phone: "+919876543213",
    property: "Annex Building",
    unit: "Room 202",
  },
  {
    id: 5,
    name: "Michael Wilson",
    email: "michael.wilson@example.com",
    phone: "+919876543214",
    property: "Main Building",
    unit: "Room 103",
  },
];

export default function Messaging() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<MessageTemplate[]>(defaultTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState<MessageTemplate | undefined>(undefined);
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);
  const [currentEditTemplate, setCurrentEditTemplate] = useState<MessageTemplate | undefined>(undefined);
  const [tenants, setTenants] = useState<MessageTenant[]>(dummyTenants);
  const [activeTab, setActiveTab] = useState("compose");

  // Create or update template
  const handleTemplateSubmit = (data: TemplateFormData) => {
    if (currentEditTemplate) {
      // Update existing template
      const updatedTemplates = templates.map((template) =>
        template.id === currentEditTemplate.id
          ? { ...template, ...data }
          : template
      );
      setTemplates(updatedTemplates);
      toast.success("Template updated successfully");
    } else {
      // Create new template
      const newTemplate: MessageTemplate = {
        id: uuidv4(),
        title: data.title,
        content: data.content,
        category: data.category,
        usage: 0,
      };
      setTemplates([...templates, newTemplate]);
      toast.success("Template created successfully");
    }
    setIsTemplateDialogOpen(false);
    setCurrentEditTemplate(undefined);
  };

  // Delete template
  const handleDeleteTemplate = (templateId: string) => {
    const updatedTemplates = templates.filter((template) => template.id !== templateId);
    setTemplates(updatedTemplates);
    
    // Clear selected template if it was deleted
    if (selectedTemplate?.id === templateId) {
      setSelectedTemplate(undefined);
    }
    
    toast.success("Template deleted successfully");
  };

  // Select template for message
  const handleSelectTemplate = (template: MessageTemplate) => {
    setSelectedTemplate(template);
    setActiveTab("compose");
    
    // Update usage count
    const updatedTemplates = templates.map((t) =>
      t.id === template.id ? { ...t, usage: t.usage + 1 } : t
    );
    setTemplates(updatedTemplates);
  };

  // Edit template
  const handleEditTemplate = (template: MessageTemplate) => {
    setCurrentEditTemplate(template);
    setIsTemplateDialogOpen(true);
  };

  // Send message
  const handleSendMessage = (message: string, tenantIds: number[], channels: string[]) => {
    // In a real app, this would call an API to send messages
    console.log("Sending message:", message);
    console.log("To tenant IDs:", tenantIds);
    console.log("Via channels:", channels);
    
    const tenantNames = tenants
      .filter(tenant => tenantIds.includes(tenant.id))
      .map(tenant => tenant.name)
      .join(", ");
      
    toast.success(`Message sent to ${tenantNames} via ${channels.join(", ")}`);
    
    // Update template usage if a template was used
    if (selectedTemplate) {
      const updatedTemplates = templates.map((t) =>
        t.id === selectedTemplate.id ? { ...t, usage: t.usage + 1 } : t
      );
      setTemplates(updatedTemplates);
      setSelectedTemplate(undefined);
    }
  };

  return (
    <div className="container mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Messaging</h1>
          <p className="text-muted-foreground">
            Create and send messages to your tenants
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => {
                  setCurrentEditTemplate(undefined);
                  setIsTemplateDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                New Template
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>
                  {currentEditTemplate ? "Edit Template" : "Create Template"}
                </DialogTitle>
                <DialogDescription>
                  {currentEditTemplate
                    ? "Update your message template"
                    : "Create a new message template to use for communications"}
                </DialogDescription>
              </DialogHeader>
              <MessageTemplateForm
                onSubmit={handleTemplateSubmit}
                onCancel={() => setIsTemplateDialogOpen(false)}
                defaultValues={currentEditTemplate}
                isEditing={!!currentEditTemplate}
              />
            </DialogContent>
          </Dialog>

          <Button
            variant="default"
            className="gap-2"
            onClick={() => setActiveTab("compose")}
          >
            <Send className="h-4 w-4" />
            New Message
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="compose" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Compose Message
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <ListChecks className="h-4 w-4" />
            Message Templates
          </TabsTrigger>
        </TabsList>

        <TabsContent value="compose" className="p-4 bg-card border rounded-md shadow-sm mt-4">
          <TenantMessageComposer
            tenants={tenants}
            selectedTemplate={selectedTemplate}
            onClearTemplate={() => setSelectedTemplate(undefined)}
            onSend={handleSendMessage}
          />
        </TabsContent>

        <TabsContent value="templates" className="p-4 bg-card border rounded-md shadow-sm mt-4">
          <MessageTemplates
            templates={templates}
            onSelect={handleSelectTemplate}
            onEdit={handleEditTemplate}
            onDelete={handleDeleteTemplate}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
