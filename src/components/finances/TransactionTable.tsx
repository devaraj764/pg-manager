
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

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
};

interface TransactionTableProps {
  transactions: Transaction[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function TransactionTable({
  transactions,
  currentPage,
  totalPages,
  onPageChange
}: TransactionTableProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length > 0 ? (
              transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-full ${
                        transaction.type === "Income" ? "bg-green-500/10" : "bg-orange-500/10"
                      }`}>
                        <CreditCard className={`h-4 w-4 ${
                          transaction.type === "Income" ? "text-green-500" : "text-orange-500"
                        }`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{transaction.category}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    <span className={transaction.type === "Income" ? "text-green-600" : "text-orange-600"}>
                      {transaction.type === "Income" ? "+" : "-"}₹{transaction.amount.toLocaleString('en-IN')}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p className="font-medium">{transaction.payer}</p>
                      {transaction.unit && <p className="text-xs text-muted-foreground">{transaction.unit}</p>}
                    </div>
                  </TableCell>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell>
                    <Badge variant={
                      transaction.status === "Completed" ? "outline" : 
                      transaction.status === "Pending" ? "default" : "destructive"
                    } className={
                      transaction.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""
                    }>
                      {transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">View</Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No transactions found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
            
            {Array.from({length: totalPages}).map((_, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  isActive={currentPage === i + 1}
                  onClick={() => onPageChange(i + 1)}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            
            <PaginationItem>
              <PaginationNext 
                onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
