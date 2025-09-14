
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Home, Plus, Search, User, Users } from "lucide-react";
import { toast } from "sonner";
import OutingForm, { OutingFormData } from "@/components/outings/OutingForm";
import OutingsList from "@/components/outings/OutingsList";
import LeavesList from "@/components/outings/LeavesList";
import LeaveForm, { LeaveFormData } from "@/components/outings/LeaveForm";

export default function OutingsAndLeaves() {
  const [activeTab, setActiveTab] = useState("outings");
  const [showOutingForm, setShowOutingForm] = useState(false);
  const [showLeaveForm, setShowLeaveForm] = useState(false);

  // Handle form submission and cancel
  const handleOutingSubmit = (data: OutingFormData) => {
    console.log("Outing form data:", data);
    toast.success("Outing recorded successfully");
    setShowOutingForm(false);
  };

  const handleLeaveSubmit = (data: LeaveFormData) => {
    console.log("Leave form data:", data);
    toast.success("Leave request recorded successfully");
    setShowLeaveForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Outings & Leaves</h2>
          <p className="text-muted-foreground">
            Track tenant outings and leave requests for better management
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          {activeTab === "outings" && !showOutingForm ? (
            <Button 
              onClick={() => setShowOutingForm(true)}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Record Outing
            </Button>
          ) : activeTab === "leaves" && !showLeaveForm ? (
            <Button 
              onClick={() => setShowLeaveForm(true)}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Record Leave
            </Button>
          ) : null}
        </div>
      </div>

      <Tabs 
        defaultValue="outings" 
        value={activeTab}
        onValueChange={(value) => {
          setActiveTab(value);
          setShowOutingForm(false);
          setShowLeaveForm(false);
        }}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="outings" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Outings</span>
          </TabsTrigger>
          <TabsTrigger value="leaves" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Leaves</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="outings">
          {showOutingForm ? (
            <OutingForm 
              onSubmit={handleOutingSubmit} 
              onCancel={() => setShowOutingForm(false)} 
            />
          ) : (
            <OutingsList />
          )}
        </TabsContent>
        
        <TabsContent value="leaves">
          {showLeaveForm ? (
            <LeaveForm 
              onSubmit={handleLeaveSubmit} 
              onCancel={() => setShowLeaveForm(false)} 
            />
          ) : (
            <LeavesList />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
