import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageTemplate } from "./MessageTemplates";
import { Check, Copy, Send, Share2, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import TenantMessageForm from "@/components/tenants/TenantMessageForm";

export interface Tenant {
  id: number;
  name: string;
  email: string;
  phone: string;
  property: string;
  unit: string;
  image?: string;
}

interface TenantMessageComposerProps {
  tenants: Tenant[];
  selectedTemplate?: MessageTemplate;
  onClearTemplate: () => void;
  onSend: (message: string, tenantIds: number[], channels: string[]) => void;
}

export function TenantMessageComposer({ 
  tenants, 
  selectedTemplate, 
  onClearTemplate,
  onSend
}: TenantMessageComposerProps) {
  const [message, setMessage] = useState(selectedTemplate?.content || "");
  const [selectedTenantIds, setSelectedTenantIds] = useState<number[]>([]);
  const [sendViaWhatsapp, setSendViaWhatsapp] = useState(true);
  const [sendViaEmail, setSendViaEmail] = useState(false);
  const [sendViaSMS, setSendViaSMS] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [copied, setCopied] = useState(false);
  
  // Reset message when template changes
  React.useEffect(() => {
    if (selectedTemplate) {
      setMessage(selectedTemplate.content);
    }
  }, [selectedTemplate]);

  const handleCopyLink = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success("Link copied to clipboard");
    }
  };

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast.error("Please enter a message");
      return;
    }
    
    if (selectedTenantIds.length === 0) {
      toast.error("Please select at least one tenant");
      return;
    }
    
    const channels = [];
    if (sendViaWhatsapp) channels.push("whatsapp");
    if (sendViaEmail) channels.push("email");
    if (sendViaSMS) channels.push("sms");
    
    if (channels.length === 0) {
      toast.error("Please select at least one channel");
      return;
    }
    
    onSend(message, selectedTenantIds, channels);
    
    // Generate WhatsApp share links for selected tenants
    if (sendViaWhatsapp) {
      const selectedTenants = tenants.filter(tenant => selectedTenantIds.includes(tenant.id));
      
      // For demo purposes, we'll just open a WhatsApp link for the first tenant
      if (selectedTenants.length > 0) {
        const tenant = selectedTenants[0];
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${tenant.phone.replace(/\D/g, '')}?text=${encodedMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium">Compose Message</h3>
          {selectedTemplate && (
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-muted text-foreground">
                Using template: {selectedTemplate.title}
              </Badge>
              <Button variant="ghost" size="sm" onClick={onClearTemplate}>
                Clear
              </Button>
            </div>
          )}
        </div>
        
        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            className="min-h-[200px]"
          />
          <p className="text-sm text-muted-foreground mt-1">
            Use {"{tenant_name}"} to automatically include the tenant's name
          </p>
        </div>
      </div>
      
      <div>
        <Label className="text-base">Send via</Label>
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-2">
            <Checkbox 
              id="whatsapp" 
              checked={sendViaWhatsapp} 
              onCheckedChange={(checked) => setSendViaWhatsapp(checked as boolean)}
            />
            <Label htmlFor="whatsapp" className="cursor-pointer">WhatsApp</Label>
          </div>
          
          <div className="flex items-center gap-2">
            <Checkbox 
              id="email" 
              checked={sendViaEmail} 
              onCheckedChange={(checked) => setSendViaEmail(checked as boolean)}
            />
            <Label htmlFor="email" className="cursor-pointer">Email</Label>
          </div>
          
          <div className="flex items-center gap-2">
            <Checkbox 
              id="sms" 
              checked={sendViaSMS} 
              onCheckedChange={(checked) => setSendViaSMS(checked as boolean)}
            />
            <Label htmlFor="sms" className="cursor-pointer">SMS</Label>
          </div>
        </div>
      </div>
      
      <TenantMessageForm 
        tenants={tenants}
        selectedIds={selectedTenantIds}
        onSelectIds={setSelectedTenantIds}
        onSubmit={(message, selectedIds) => {
          const channels = [];
          if (sendViaWhatsapp) channels.push("whatsapp");
          if (sendViaEmail) channels.push("email");
          if (sendViaSMS) channels.push("sms");
          
          onSend(message, selectedIds, channels);
        }}
      />
      
      <div className="flex justify-end space-x-2">
        <Button 
          variant="default" 
          onClick={handleSendMessage}
          disabled={!message.trim() || selectedTenantIds.length === 0}
        >
          <Send className="mr-2 h-4 w-4" />
          Send Message
        </Button>
      </div>
    </div>
  );
}
