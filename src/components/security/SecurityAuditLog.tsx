
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertCircle, CheckCircle, Clock, ShieldAlert, ShieldCheck, UserX } from "lucide-react";
import { format } from "date-fns";
import { useAuth } from "@/contexts/AuthContext";

type AuditLogEvent = {
  id: string;
  timestamp: Date;
  eventType: string;
  userId?: string;
  userName?: string;
  ipAddress?: string;
  userAgent?: string;
  details: string;
  severity: "low" | "medium" | "high" | "critical";
};

// Mock audit log data (in production, this would come from a secure backend)
const MOCK_AUDIT_LOGS: AuditLogEvent[] = [
  {
    id: "1",
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    eventType: "login_success",
    userId: "1",
    userName: "Admin User",
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    details: "User logged in successfully",
    severity: "low"
  },
  {
    id: "2",
    timestamp: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    eventType: "login_failure",
    ipAddress: "203.0.113.42",
    userAgent: "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36",
    details: "Failed login attempt for user: manager@example.com (invalid password)",
    severity: "medium"
  },
  {
    id: "3",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    eventType: "data_access",
    userId: "2",
    userName: "Manager",
    ipAddress: "198.51.100.73",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    details: "Accessed tenant financial records",
    severity: "low"
  },
  {
    id: "4",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    eventType: "unauthorized_access_attempt",
    ipAddress: "45.227.253.214",
    userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    details: "Attempted to access admin dashboard without proper authentication",
    severity: "high"
  },
  {
    id: "5",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
    eventType: "settings_changed",
    userId: "1",
    userName: "Admin User",
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    details: "Changed security settings: Enabled two-factor authentication",
    severity: "medium"
  },
  {
    id: "6",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    eventType: "suspicious_activity",
    ipAddress: "91.189.91.49",
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
    details: "Multiple rapid API requests detected, possible brute force attack",
    severity: "critical"
  }
];

export default function SecurityAuditLog() {
  const { user } = useAuth();
  const [logs, setLogs] = useState<AuditLogEvent[]>([]);
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  
  useEffect(() => {
    // In a real app, this would fetch logs from the backend
    // For now, use our mock data
    setLogs(MOCK_AUDIT_LOGS);
  }, []);
  
  // Get the event icon based on event type
  const getEventIcon = (eventType: string, severity: string) => {
    switch (eventType) {
      case "login_success":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "login_failure":
        return <UserX className="h-4 w-4 text-amber-500" />;
      case "data_access":
        return <Clock className="h-4 w-4 text-blue-500" />;
      case "unauthorized_access_attempt":
        return <ShieldAlert className="h-4 w-4 text-red-500" />;
      case "settings_changed":
        return <ShieldCheck className="h-4 w-4 text-purple-500" />;
      case "suspicious_activity":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };
  
  // Get the severity badge style
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "low":
        return <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">Low</span>;
      case "medium":
        return <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800">Medium</span>;
      case "high":
        return <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-800">High</span>;
      case "critical":
        return <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800">Critical</span>;
      default:
        return <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800">Unknown</span>;
    }
  };
  
  // Filter logs based on selected severity
  const filteredLogs = filterSeverity === "all" 
    ? logs 
    : logs.filter(log => log.severity === filterSeverity);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Security Audit Log</CardTitle>
        <CardDescription>
          Review recent security events and activities
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex justify-between items-center">
          <div className="flex gap-2">
            <select 
              className="text-sm border rounded p-1" 
              value={filterSeverity} 
              onChange={(e) => setFilterSeverity(e.target.value)}
            >
              <option value="all">All Severities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <span className="text-sm text-muted-foreground">
            Showing {filteredLogs.length} events
          </span>
        </div>
        
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Severity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-xs">
                      {format(log.timestamp, "MMM d, h:mm a")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getEventIcon(log.eventType, log.severity)}
                        <span className="text-xs capitalize">
                          {log.eventType.replace(/_/g, " ")}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      {log.userName || "Unknown User"}
                    </TableCell>
                    <TableCell className="text-xs max-w-[200px] truncate">
                      {log.details}
                    </TableCell>
                    <TableCell>
                      {getSeverityBadge(log.severity)}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-4 text-sm text-muted-foreground">
                    No security events found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
