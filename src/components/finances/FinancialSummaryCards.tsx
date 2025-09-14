
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IndianRupee, TrendingUp, TrendingDown, Clock, AlertCircle, CircleDollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type SummaryData = {
  income: number;
  expenses: number;
  pending: number;
  profit: number;
};

interface FinancialSummaryCardsProps {
  currentMonthSummary: SummaryData;
  previousMonthSummary: SummaryData;
  showTenantFeeLink?: boolean;
}

export function FinancialSummaryCards({ 
  currentMonthSummary, 
  previousMonthSummary,
  showTenantFeeLink = true
}: FinancialSummaryCardsProps) {
  // Calculate percentage changes
  const incomeChange = previousMonthSummary.income > 0 
    ? ((currentMonthSummary.income - previousMonthSummary.income) / previousMonthSummary.income) * 100
    : 0;
    
  const expenseChange = previousMonthSummary.expenses > 0 
    ? ((currentMonthSummary.expenses - previousMonthSummary.expenses) / previousMonthSummary.expenses) * 100
    : 0;
    
  const profitChange = previousMonthSummary.profit > 0 
    ? ((currentMonthSummary.profit - previousMonthSummary.profit) / previousMonthSummary.profit) * 100
    : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Income (This Month)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <IndianRupee className="w-5 h-5 mr-2 text-green-500" />
            <div className="text-2xl font-bold">₹{currentMonthSummary.income.toLocaleString('en-IN')}</div>
          </div>
          {incomeChange !== 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              <span className={incomeChange >= 0 ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                {incomeChange >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {Math.abs(incomeChange).toFixed(1)}% from last month
              </span>
            </p>
          )}
          
          {showTenantFeeLink && (
            <Button variant="link" asChild className="mt-2 p-0 h-auto text-xs">
              <Link to="/tenant-fees">
                <CircleDollarSign className="w-3 h-3 mr-1" />
                Manage Tenant Fees
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Expenses (This Month)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <IndianRupee className="w-5 h-5 mr-2 text-orange-500" />
            <div className="text-2xl font-bold">₹{currentMonthSummary.expenses.toLocaleString('en-IN')}</div>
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
            Net Profit (This Month)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <IndianRupee className="w-5 h-5 mr-2 text-primary" />
            <div className="text-2xl font-bold">₹{currentMonthSummary.profit.toLocaleString('en-IN')}</div>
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
    </div>
  );
}
