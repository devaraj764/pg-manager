
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export interface MessageTemplate {
  id: string;
  title: string;
  content: string;
  category: 'maintenance' | 'announcement' | 'payment' | 'mess' | 'holiday' | 'other';
  usage: number;
}

interface MessageTemplatesProps {
  templates: MessageTemplate[];
  onSelect: (template: MessageTemplate) => void;
  onEdit: (template: MessageTemplate) => void;
  onDelete: (templateId: string) => void;
}

export function MessageTemplates({ templates, onSelect, onEdit, onDelete }: MessageTemplatesProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'maintenance': return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
      case 'announcement': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'payment': return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'mess': return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'holiday': return 'bg-red-100 text-red-800 hover:bg-red-200';
      default: return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Template copied to clipboard");
  };

  if (templates.length === 0) {
    return (
      <div className="text-center p-8 border rounded-lg bg-muted/20">
        <p className="text-muted-foreground">No message templates yet</p>
        <p className="text-sm text-muted-foreground mt-1">Create your first template to get started</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {templates.map((template) => (
        <Card key={template.id} className="overflow-hidden transition-all hover:shadow-md">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-base font-medium">{template.title}</CardTitle>
              <Badge variant="outline" className={getCategoryColor(template.category)}>
                {template.category}
              </Badge>
            </div>
            <CardDescription className="text-xs">
              Used {template.usage} times
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-2">
            <p className="text-sm line-clamp-3">{template.content}</p>
          </CardContent>
          <CardFooter className="flex justify-between pt-2">
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm" onClick={() => onEdit(template)}>
                <Edit className="h-4 w-4" />
                <span className="sr-only">Edit</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard(template.content)}>
                <Copy className="h-4 w-4" />
                <span className="sr-only">Copy</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete(template.id)}>
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete</span>
              </Button>
            </div>
            <Button 
              variant="default" 
              size="sm" 
              className="ml-auto"
              onClick={() => onSelect(template)}
            >
              Use
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
