
import { useState } from "react";
import { IndianRupee, Plus, Search, Filter, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { toast } from "sonner";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { RecordTransactionForm } from "@/components/finances/RecordTransactionForm";
import { TransactionTable } from "@/components/finances/TransactionTable";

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

export default function Finances() {
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<"Income" | "Expense">("Income");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      type: "Income",
      category: "Rent",
      amount: 12000,
      property: "Harmony PG",
      unit: "Room 101",
      payer: "Rahul Sharma",
      date: "01 Apr 2025",
      status: "Completed",
      paymentMethod: "Bank Transfer",
      reference: "REF123456",
    },
    {
      id: 2,
      type: "Income",
      category: "Rent",
      amount: 28000,
      property: "Harmony PG",
      unit: "Flat 201",
      payer: "Anjali Joshi",
      date: "01 Apr 2025",
      status: "Completed",
      paymentMethod: "UPI",
    },
    {
      id: 3,
      type: "Expense",
      category: "Utilities",
      amount: 15000,
      property: "Harmony PG",
      unit: null,
      payer: "BSES Delhi",
      date: "28 Mar 2025",
      status: "Completed",
      paymentMethod: "Bank Transfer",
    },
    {
      id: 4,
      type: "Expense",
      category: "Maintenance",
      amount: 8500,
      property: "Harmony PG",
      unit: "Flat 102",
      payer: "City Plumbers",
      date: "25 Mar 2025",
      status: "Completed",
      paymentMethod: "Cash",
    },
    {
      id: 5,
      type: "Income",
      category: "Rent",
      amount: 18000,
      property: "Harmony PG",
      unit: "Room 205",
      payer: "Priya Singh",
      date: "01 Apr 2025",
      status: "Pending",
      paymentMethod: "Check",
    },
  ]);
  
  const { toast: useToastHook } = useToast();
  const isMobile = useIsMobile();

  // Filter transactions based on search
  const filteredTransactions = transactions.filter(transaction => {
    if (searchQuery && !transaction.payer.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !transaction.category.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });
  
  // Calculate financial summaries
  const calculateSummary = () => {
    let income = 0;
    let expenses = 0;
    
    transactions.forEach(tx => {
      if (tx.type === "Income" && tx.status === "Completed") {
        income += tx.amount;
      } else if (tx.type === "Expense" && tx.status === "Completed") {
        expenses += tx.amount;
      }
    });
    
    return {
      income,
      expenses,
      profit: income - expenses
    };
  };
  
  const financialSummary = calculateSummary();

  const handleAddTransaction = (values: any) => {
    const newTransaction: Transaction = {
      id: Math.max(0, ...transactions.map(t => t.id)) + 1,
      type: values.type,
      category: values.category,
      amount: parseFloat(values.amount),
      property: "Harmony PG",
      unit: values.unit || null,
      payer: values.payerPayee,
      date: new Intl.DateTimeFormat('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).format(values.date),
      status: values.status || "Completed",
      paymentMethod: values.paymentMethod,
      reference: values.reference,
      description: values.description
    };

    setTransactions([newTransaction, ...transactions]);
    setIsAddTransactionOpen(false);
    toast(`New ${values.type.toLowerCase()} has been successfully recorded.`);
  };

  const openAddTransactionDialog = (type: "Income" | "Expense") => {
    setTransactionType(type);
    setIsAddTransactionOpen(true);
  };

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Render transaction dialog/drawer
  const renderTransactionDialog = () => {
    if (isMobile) {
      return (
        <Drawer open={isAddTransactionOpen} onOpenChange={setIsAddTransactionOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Record {transactionType}</DrawerTitle>
              <DrawerDescription>Add a new {transactionType.toLowerCase()} record.</DrawerDescription>
            </DrawerHeader>
            <div className="px-4 py-2 overflow-y-auto">
              <RecordTransactionForm 
                onSubmit={handleAddTransaction}
                initialType={transactionType} 
              />
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      );
    }
    
    return (
      <Dialog open={isAddTransactionOpen} onOpenChange={setIsAddTransactionOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Record {transactionType}</DialogTitle>
            <DialogDescription>Add a new {transactionType.toLowerCase()} record.</DialogDescription>
          </DialogHeader>
          <RecordTransactionForm 
            onSubmit={handleAddTransaction}
            initialType={transactionType} 
          />
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Finances</h1>
          <p className="text-muted-foreground">
            Track income, expenses, and manage your PG's financial performance
          </p>
        </div>
        {!isMobile && (
          <div className="flex gap-3">
            <Button 
              onClick={() => openAddTransactionDialog("Expense")} 
              variant="outline" 
              className="bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2" />
              Record Expense
            </Button>
            <Button 
              onClick={() => openAddTransactionDialog("Income")} 
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Record Income
            </Button>
          </div>
        )}
      </div>
      
      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-green-100 mr-3">
                <IndianRupee className="h-4 w-4 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-green-600">
                ₹{financialSummary.income.toLocaleString('en-IN')}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-orange-100 mr-3">
                <IndianRupee className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold text-orange-600">
                ₹{financialSummary.expenses.toLocaleString('en-IN')}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Net Profit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-blue-100 mr-3">
                {financialSummary.profit >= 0 ? 
                  <TrendingUp className="h-4 w-4 text-blue-500" /> :
                  <TrendingDown className="h-4 w-4 text-red-500" />
                }
              </div>
              <div className={`text-2xl font-bold ${financialSummary.profit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                ₹{financialSummary.profit.toLocaleString('en-IN')}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Search and Filter */}
      <div className="flex items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search transactions..." 
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="ml-2">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>
      
      {/* Transaction Table with Pagination */}
      <TransactionTable 
        transactions={paginatedTransactions}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
      
      {/* Mobile floating action button */}
      {isMobile && (
        <div className="fixed bottom-24 right-4 flex flex-col gap-2 z-40">
          <Button 
            onClick={() => openAddTransactionDialog("Expense")} 
            variant="outline" 
            className="rounded-full w-12 h-12 shadow-lg bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-300"
            size="icon"
          >
            <span className="sr-only">Record Expense</span>
            <IndianRupee className="h-5 w-5" />
          </Button>
          <Button 
            onClick={() => openAddTransactionDialog("Income")} 
            className="rounded-full w-14 h-14 shadow-lg bg-green-600 hover:bg-green-700"
            size="icon"
          >
            <span className="sr-only">Record Income</span>
            <Plus className="h-6 w-6" />
          </Button>
        </div>
      )}
      
      {renderTransactionDialog()}
    </div>
  );
}
