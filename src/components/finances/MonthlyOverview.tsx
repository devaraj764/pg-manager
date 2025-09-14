
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDollarSign, TrendingUp, TrendingDown, Clock } from "lucide-react";

type SummaryData = {
  income: number;
  expenses: number;
  pending: number;
  profit: number;
};

interface MonthlyOverviewProps {
  summary: SummaryData;
  previousMonthSummary: SummaryData;
  monthName: string;
}

export function MonthlyOverview({ summary, previousMonthSummary, monthName }: MonthlyOverviewProps) {
  // Calculate percentage changes
  const incomeChange = previousMonthSummary.income > 0 
    ? ((summary.income - previousMonthSummary.income) / previousMonthSummary.income) * 100
    : 0;
    
  const expenseChange = previousMonthSummary.expenses > 0 
    ? ((summary.expenses - previousMonthSummary.expenses) / previousMonthSummary.expenses) * 100
    : 0;
    
  const profitChange = previousMonthSummary.profit > 0 
    ? ((summary.profit - previousMonthSummary.profit) / previousMonthSummary.profit) * 100
    : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Income ({monthName})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <CircleDollarSign className="w-5 h-5 mr-2 text-green-500" />
            <div className="text-2xl font-bold">₹{summary.income.toLocaleString('en-IN')}</div>
          </div>
          {incomeChange !== 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              <span className={incomeChange >= 0 ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                {incomeChange >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {Math.abs(incomeChange).toFixed(1)}% from last month
              </span>
            </p>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Expenses ({monthName})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <CircleDollarSign className="w-5 h-5 mr-2 text-orange-500" />
            <div className="text-2xl font-bold">₹{summary.expenses.toLocaleString('en-IN')}</div>
          </div>
          {expenseChange !== 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              <span className={expenseChange <= 0 ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                {expenseChange <= 0 ? <TrendingDown className="w-3 h-3 mr-1" /> : <TrendingUp className="w-3 h-3 mr-1" />}
                {Math.abs(expenseChange).toFixed(1)}% from last month
              </span>
            </p>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Net Profit ({monthName})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <CircleDollarSign className="w-5 h-5 mr-2 text-primary" />
            <div className="text-2xl font-bold">₹{summary.profit.toLocaleString('en-IN')}</div>
          </div>
          {profitChange !== 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              <span className={profitChange >= 0 ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                {profitChange >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {Math.abs(profitChange).toFixed(1)}% from last month
              </span>
            </p>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Pending Income ({monthName})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <Clock className="w-5 h-5 mr-2 text-amber-500" />
            <div className="text-2xl font-bold">₹{summary.pending.toLocaleString('en-IN')}</div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {summary.pending > 0 
              ? "Pending payments to be collected" 
              : "No pending payments for this month"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
