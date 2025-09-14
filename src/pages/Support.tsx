
import React from "react";
import SupportHeader from "@/components/support/SupportHeader";
import TicketForm from "@/components/support/TicketForm";
import TicketList from "@/components/support/TicketList";
import SupportFAQ from "@/components/support/SupportFAQ";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMediaQuery } from "@/hooks/use-media-query";

const Support = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div className="container py-6 animate-fade-in">
      <SupportHeader />
      
      <Tabs defaultValue="new-ticket" className="mt-6">
        <TabsList className="w-full grid grid-cols-3 mb-6">
          <TabsTrigger value="new-ticket">New Ticket</TabsTrigger>
          <TabsTrigger value="my-tickets">My Tickets</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
        </TabsList>
        
        <TabsContent value="new-ticket" className="mt-2">
          <div className={isMobile ? "px-0" : "px-4"}>
            <TicketForm />
          </div>
        </TabsContent>
        
        <TabsContent value="my-tickets" className="mt-2">
          <div className={isMobile ? "px-0" : "px-4"}>
            <TicketList />
          </div>
        </TabsContent>
        
        <TabsContent value="faq" className="mt-2">
          <div className={isMobile ? "px-0" : "px-4"}>
            <SupportFAQ />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Support;
