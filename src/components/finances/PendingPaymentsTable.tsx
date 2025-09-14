
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle2, CreditCard, Clock } from "lucide-react";

type Transaction = {
  id: number;
  type: "Income" | "Expense";
  category: string;
  amount: number;
  property: string;
  unit: string | null;
  payer: string;
  date: string;
  status: "Completed" | "Pending" | "Failed";
  paymentMethod?: string;
  reference?: string;
  description?: string;
  attachments?: string[];
  dueDate?: string;
  reminderSent?: boolean;
};

interface PendingPaymentsTableProps {
  pendingPayments: Transaction[];
  onViewTransaction: (transaction: Transaction) => void;
  onSendReminder: (transaction: Transaction) => void;
  onMarkAsPaid: (transaction: Transaction) => void;
}

export function PendingPaymentsTable({
  pendingPayments,
  onViewTransaction,
  onSendReminder,
  onMarkAsPaid
}: PendingPaymentsTableProps) {
  // Function to determine if a payment is overdue
  const isOverdue = (payment: Transaction) => {
    if (!payment.dueDate) return false;
    
    const dueDate = new Date(payment.dueDate.replace(/(\d+) ([A-Za-z]{3}) (\d{4})/, '$3-$2-$1'));
    return dueDate < new Date();
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tenant</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pendingPayments.length > 0 ? (
            pendingPayments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell>
                  <div className="font-medium">{payment.payer}</div>
                  <div className="text-xs text-muted-foreground">{payment.category}</div>
                </TableCell>
                <TableCell>{payment.unit || "N/A"}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {isOverdue(payment) && <AlertTriangle className="h-4 w-4 text-red-500" />}
                    {payment.dueDate || payment.date}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-amber-600">
                  ₹{payment.amount.toLocaleString('en-IN')}
                </TableCell>
                <TableCell>
                  <Badge>
                    Pending
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onMarkAsPaid(payment)}
                      title="Mark as paid"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onSendReminder(payment)}
                      disabled={payment.reminderSent}
                      title={payment.reminderSent ? "Reminder already sent" : "Send payment reminder"}
                    >
                      <Clock className={`h-4 w-4 ${payment.reminderSent ? "text-green-500" : ""}`} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onViewTransaction(payment)}
                      title="View details"
                    >
                      <CreditCard className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                No pending payments found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
