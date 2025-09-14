
import React from "react";
import { Leave } from "@/types/outingLeave";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/date";

interface LeaveListProps {
  leaves: Leave[];
}

const LeaveList: React.FC<LeaveListProps> = ({ leaves }) => {
  return (
    <div className="divide-y divide-border">
      {leaves.map((leave) => (
        <div key={leave.id} className="py-4 px-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-semibold">{leave.reason}</h3>
              <p className="text-xs text-muted-foreground">
                {formatDate(leave.fromDate)} - {formatDate(leave.toDate)}
              </p>
            </div>
            <div>
              {leave.status === "approved" ? (
                <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                  Approved
                </Badge>
              ) : leave.status === "rejected" ? (
                <Badge variant="destructive" className="bg-red-500/10 text-red-500 border-red-500/20">
                  Rejected
                </Badge>
              ) : (
                <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                  Pending
                </Badge>
              )}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Type: {leave.type}</p>
        </div>
      ))}
    </div>
  );
};

export default LeaveList;
