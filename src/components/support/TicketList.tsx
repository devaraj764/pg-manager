
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Search, MessageSquare, Clock, AlertTriangle, CheckCircle, Clock4 } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";

// Mock data for tickets
const mockTickets = [
  {
    id: "TIC-1001",
    subject: "Unable to access tenant records",
    status: "open",
    priority: "high",
    createdAt: "2025-04-08T10:30:00Z",
    lastUpdated: "2025-04-08T14:20:00Z",
    category: "technical",
    description: "I'm trying to view my tenant records but the page keeps loading indefinitely. This started happening after the latest update.",
    messages: [
      { 
        sender: "user", 
        text: "I'm trying to view my tenant records but the page keeps loading indefinitely. This started happening after the latest update.", 
        time: "2025-04-08T10:30:00Z" 
      },
      { 
        sender: "support", 
        text: "Thank you for reporting this issue. Could you please let us know which browser and device you're using?", 
        time: "2025-04-08T11:45:00Z" 
      },
      { 
        sender: "user", 
        text: "I'm using Chrome on Windows 10 laptop.", 
        time: "2025-04-08T12:20:00Z" 
      },
      { 
        sender: "support", 
        text: "We're looking into this issue and will get back to you shortly with a solution.", 
        time: "2025-04-08T14:20:00Z" 
      },
    ]
  },
  {
    id: "TIC-1002",
    subject: "Billing discrepancy in monthly statement",
    status: "in-progress",
    priority: "medium",
    createdAt: "2025-04-05T09:15:00Z",
    lastUpdated: "2025-04-07T16:40:00Z",
    category: "billing",
    description: "The monthly statement shows incorrect charges for March. The amount is higher than what was agreed upon.",
    messages: [
      { 
        sender: "user", 
        text: "The monthly statement shows incorrect charges for March. The amount is higher than what was agreed upon.", 
        time: "2025-04-05T09:15:00Z" 
      },
      { 
        sender: "support", 
        text: "We apologize for the inconvenience. Our billing team is reviewing your account and will respond shortly.", 
        time: "2025-04-06T11:30:00Z" 
      },
      { 
        sender: "support", 
        text: "Our team has identified the issue. There was an incorrect calculation for the service tax. We'll send a corrected statement within 24 hours.", 
        time: "2025-04-07T16:40:00Z" 
      },
    ]
  },
  {
    id: "TIC-1003",
    subject: "Feature request: Multiple payment options",
    status: "closed",
    priority: "low",
    createdAt: "2025-03-28T14:22:00Z",
    lastUpdated: "2025-04-01T09:10:00Z",
    category: "feature",
    description: "It would be helpful to have multiple payment options for tenants such as UPI, credit cards, and net banking.",
    messages: [
      { 
        sender: "user", 
        text: "It would be helpful to have multiple payment options for tenants such as UPI, credit cards, and net banking.", 
        time: "2025-03-28T14:22:00Z" 
      },
      { 
        sender: "support", 
        text: "Thank you for your suggestion! We'll forward this to our product team for consideration in a future update.", 
        time: "2025-03-29T10:15:00Z" 
      },
      { 
        sender: "support", 
        text: "Good news! Our product team has added this feature to our roadmap. We expect to implement multiple payment options in the next quarter's update.", 
        time: "2025-04-01T09:10:00Z" 
      },
    ]
  }
];

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "open":
      return "bg-blue-500 hover:bg-blue-600";
    case "in-progress":
      return "bg-yellow-500 hover:bg-yellow-600";
    case "closed":
      return "bg-green-500 hover:bg-green-600";
    default:
      return "bg-gray-500 hover:bg-gray-600";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "open":
      return <Clock className="h-4 w-4" />;
    case "in-progress":
      return <Clock4 className="h-4 w-4" />;
    case "closed":
      return <CheckCircle className="h-4 w-4" />;
    default:
      return <AlertTriangle className="h-4 w-4" />;
  }
};

const getPriorityBadge = (priority: string) => {
  switch (priority) {
    case "low":
      return <Badge variant="outline" className="text-green-600 border-green-600">Low</Badge>;
    case "medium":
      return <Badge variant="outline" className="text-blue-600 border-blue-600">Medium</Badge>;
    case "high":
      return <Badge variant="outline" className="text-orange-600 border-orange-600">High</Badge>;
    case "urgent":
      return <Badge variant="outline" className="text-red-600 border-red-600">Urgent</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
};

const TicketList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTicket, setSelectedTicket] = useState<typeof mockTickets[0] | null>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const filteredTickets = mockTickets.filter(ticket =>
    ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const TicketDetails = () => (
    <>
      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold">{selectedTicket?.subject}</h3>
            <div className="flex items-center gap-2">
              {getPriorityBadge(selectedTicket?.priority || "")}
              <Badge className={`${getStatusColor(selectedTicket?.status || "")} text-white`}>
                {selectedTicket?.status.charAt(0).toUpperCase() + selectedTicket?.status.slice(1)}
              </Badge>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Ticket ID: {selectedTicket?.id} • Created: {formatDate(selectedTicket?.createdAt || "")}
          </div>
        </div>
        
        <Separator />
        
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {selectedTicket?.messages.map((message, index) => (
            <div 
              key={index} 
              className={`flex flex-col p-3 rounded-lg ${
                message.sender === "user" 
                  ? "bg-secondary ml-auto max-w-[80%]" 
                  : "bg-primary text-primary-foreground max-w-[80%]"
              }`}
            >
              <p className="text-sm mb-1">{message.text}</p>
              <span className="text-xs self-end opacity-80">
                {formatDate(message.time)}
              </span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center gap-2 pt-4">
          <Input 
            placeholder="Type your reply..." 
            className="flex-1" 
          />
          <Button size="sm">
            <MessageSquare className="h-4 w-4 mr-2" />
            Reply
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <Card className="border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle>My Support Tickets</CardTitle>
        <CardDescription>
          View and manage your support requests
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tickets..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filteredTickets.length > 0 ? (
          <div className="space-y-3">
            {filteredTickets.map((ticket) => (
              isMobile ? (
                <Drawer key={ticket.id}>
                  <DrawerTrigger asChild>
                    <div 
                      onClick={() => setSelectedTicket(ticket)} 
                      className="flex flex-col gap-2 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{ticket.id}</span>
                        <Badge className={`${getStatusColor(ticket.status)} text-white`}>
                          {getStatusIcon(ticket.status)}
                          <span className="ml-1">{ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}</span>
                        </Badge>
                      </div>
                      <h3 className="font-medium truncate">{ticket.subject}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">
                          Last updated: {formatDate(ticket.lastUpdated)}
                        </span>
                        {getPriorityBadge(ticket.priority)}
                      </div>
                    </div>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Ticket Details</DrawerTitle>
                      <DrawerDescription>View and respond to your ticket</DrawerDescription>
                    </DrawerHeader>
                    <div className="px-4">
                      <TicketDetails />
                    </div>
                    <DrawerFooter>
                      <DrawerClose asChild>
                        <Button variant="outline">Close</Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              ) : (
                <Dialog key={ticket.id}>
                  <DialogTrigger asChild>
                    <div 
                      onClick={() => setSelectedTicket(ticket)} 
                      className="flex justify-between items-center p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{ticket.id}</span>
                          <h3 className="font-medium">{ticket.subject}</h3>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          Last updated: {formatDate(ticket.lastUpdated)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        {getPriorityBadge(ticket.priority)}
                        <Badge className={`${getStatusColor(ticket.status)} text-white`}>
                          {getStatusIcon(ticket.status)}
                          <span className="ml-1">{ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}</span>
                        </Badge>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Ticket Details</DialogTitle>
                      <DialogDescription>View and respond to your ticket</DialogDescription>
                    </DialogHeader>
                    <TicketDetails />
                  </DialogContent>
                </Dialog>
              )
            ))}
          </div>
        ) : (
          <div className="text-center p-8">
            <p className="text-muted-foreground">No tickets found</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TicketList;
