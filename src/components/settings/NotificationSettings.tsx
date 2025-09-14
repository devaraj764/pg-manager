
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

interface NotificationOption {
  id: string;
  title: string;
  description: string;
  defaultEnabled: boolean;
}

const NotificationSettings = () => {
  const notificationGroups = [
    {
      title: "System Notifications",
      options: [
        {
          id: "system_updates",
          title: "System Updates",
          description: "Receive notifications about system updates and maintenance",
          defaultEnabled: true,
        },
        {
          id: "security_alerts",
          title: "Security Alerts",
          description: "Get notified about important security issues",
          defaultEnabled: true,
        },
      ],
    },
    {
      title: "Tenant Activity",
      options: [
        {
          id: "new_tenants",
          title: "New Tenants",
          description: "Notifications when new tenants are added",
          defaultEnabled: true,
        },
        {
          id: "tenant_payments",
          title: "Tenant Payments",
          description: "Notifications about tenant payment activity",
          defaultEnabled: true,
        },
        {
          id: "tenant_complaints",
          title: "Tenant Complaints",
          description: "Alerts when tenants raise complaints or issues",
          defaultEnabled: true,
        },
      ],
    },
    {
      title: "Maintenance",
      options: [
        {
          id: "maintenance_requests",
          title: "Maintenance Requests",
          description: "Get notified about new maintenance requests",
          defaultEnabled: true,
        },
        {
          id: "urgent_maintenance",
          title: "Urgent Maintenance",
          description: "Priority alerts for urgent maintenance issues",
          defaultEnabled: true,
        },
      ],
    },
    {
      title: "Finance & Billing",
      options: [
        {
          id: "payment_reminders",
          title: "Payment Reminders",
          description: "Reminders about upcoming and due payments",
          defaultEnabled: true,
        },
        {
          id: "expense_alerts",
          title: "Expense Alerts",
          description: "Notifications about unusual expenses or bill payments",
          defaultEnabled: false,
        },
      ],
    },
  ];

  // Create state for all notification options
  const [notifications, setNotifications] = useState<Record<string, boolean>>(() => {
    const initialState: Record<string, boolean> = {};
    notificationGroups.forEach((group) => {
      group.options.forEach((option) => {
        initialState[option.id] = option.defaultEnabled;
      });
    });
    return initialState;
  });

  const handleToggle = (id: string) => {
    setNotifications((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSaveChanges = () => {
    // Here we would save the notification preferences
    toast.success("Notification preferences saved!");
  };

  const NotificationToggle = ({ option }: { option: NotificationOption }) => (
    <div className="flex items-center justify-between py-3">
      <div className="space-y-0.5">
        <h3 className="text-sm font-medium">{option.title}</h3>
        <p className="text-xs text-muted-foreground">{option.description}</p>
      </div>
      <Switch
        checked={notifications[option.id]}
        onCheckedChange={() => handleToggle(option.id)}
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>
            Control which notifications you receive from the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {notificationGroups.map((group) => (
              <div key={group.title} className="space-y-3">
                <h2 className="text-base font-medium">{group.title}</h2>
                <div className="space-y-1 divide-y">
                  {group.options.map((option) => (
                    <NotificationToggle key={option.id} option={option} />
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-end pt-4">
              <Button onClick={handleSaveChanges}>
                Save Preferences
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
          <CardDescription>
            Choose how you want to receive your notifications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium">Email Notifications</h3>
                <p className="text-xs text-muted-foreground">
                  Receive notifications via email
                </p>
              </div>
              <Switch
                checked={true}
                onCheckedChange={() => {}}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium">In-App Notifications</h3>
                <p className="text-xs text-muted-foreground">
                  Receive notifications within the application
                </p>
              </div>
              <Switch
                checked={true}
                onCheckedChange={() => {}}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium">SMS Notifications</h3>
                <p className="text-xs text-muted-foreground">
                  Receive notifications via SMS (charges may apply)
                </p>
              </div>
              <Switch
                checked={false}
                onCheckedChange={() => {}}
              />
            </div>
            
            <div className="flex justify-end pt-4">
              <Button onClick={() => toast.success("Notification channels updated!")}>
                Save Channel Preferences
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationSettings;
