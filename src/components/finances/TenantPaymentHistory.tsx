
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

type PaymentRecord = {
  id: number;
  date: string;
  amount: number;
  paymentMethod: string;
  reference?: string;
  receiptUrl?: string;
  notes?: string;
};

type TenantFee = {
  tenantId: number;
  name: string;
  room: string;
  rentAmount: number;
  dueDate: string;
  status: "Paid" | "Pending" | "Overdue" | "Partially Paid";
  paidAmount: number;
  pendingAmount: number;
  lastPaymentDate?: string;
};

interface TenantPaymentHistoryProps {
  tenant: TenantFee;
  paymentHistory: PaymentRecord[];
  onDownloadReceipt?: (receiptUrl: string) => void;
}

export function TenantPaymentHistory({
  tenant,
  paymentHistory,
  onDownloadReceipt
}: TenantPaymentHistoryProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">{tenant.name} - Payment History</h2>
        <p className="text-muted-foreground">Room: {tenant.room}</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Current Payment Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Monthly Rent</p>
              <p className="text-2xl font-bold">₹{tenant.rentAmount.toLocaleString('en-IN')}</p>
            </div>
            
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Paid Amount</p>
              <p className="text-2xl font-bold text-green-600">₹{tenant.paidAmount.toLocaleString('en-IN')}</p>
            </div>
            
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Pending Amount</p>
              <p className="text-2xl font-bold text-amber-600">₹{tenant.pendingAmount.toLocaleString('en-IN')}</p>
            </div>
            
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Status</p>
              <Badge variant={
                tenant.status === "Paid" ? "outline" : 
                tenant.status === "Pending" ? "default" : 
                tenant.status === "Partially Paid" ? "secondary" : "destructive"
              } className={
                tenant.status === "Paid" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""
              }>
                {tenant.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          {paymentHistory.length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Payment Method</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead className="text-right">Receipt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentHistory.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell className="font-medium">₹{payment.amount.toLocaleString('en-IN')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-muted-foreground" />
                          <span className="capitalize">{payment.paymentMethod.replace('_', ' ')}</span>
                        </div>
                      </TableCell>
                      <TableCell>{payment.reference || "—"}</TableCell>
                      <TableCell>{payment.notes || "—"}</TableCell>
                      <TableCell className="text-right">
                        {payment.receiptUrl ? (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => onDownloadReceipt && onDownloadReceipt(payment.receiptUrl!)}
                            className="h-8 w-8 p-0"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground flex flex-col items-center">
              <FileText className="h-12 w-12 mb-2 text-muted-foreground/50" />
              <p>No payment records found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
