
import React from "react";
import { HelpCircle } from "lucide-react";

const SupportHeader = () => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <HelpCircle className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold tracking-tight">Support Center</h1>
      </div>
      <p className="text-muted-foreground">
        Need help with something? Submit a ticket and our support team will assist you.
      </p>
    </div>
  );
};

export default SupportHeader;
