
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Target, Info, AlertTriangle, Settings } from 'lucide-react';
import type { Transaction, CategoryBudget } from '@/lib/types';
import { DUMMY_BUDGET_LIMITS } from '@/lib/types';
import { startOfMonth, endOfMonth } from 'date-fns';
import { cn } from '@/lib/utils';
import ManageBudgetsDialog from '@/components/budgets/manage-budgets-dialog';

// Dummy transactions for the current month to simulate spending
const dummyTransactions: Transaction[] = [
  // Groceries
  { id: 't1', userId: 'dummy', date: new Date(), category: 'Groceries', amount: -4500, type: 'expense', description: 'Weekly shop' },
  { id: 't2', userId: 'dummy', date: new Date(), category: 'Groceries', amount: -3000, type: 'expense', description: 'Mid-week top up' },
  // Dining Out
  { id: 't3', userId: 'dummy', date: new Date(), category: 'Dining Out', amount: -2500, type: 'expense', description: 'Pizza night' },
  { id: 't4', userId: 'dummy', date: new Date(), category: 'Dining Out', amount: -8000, type: 'expense', description: 'Fancy dinner' }, // Over budget
  // Utilities
  { id: 't5', userId: 'dummy', date: new Date(), category: 'Utilities', amount: -12000, type: 'expense', description: 'Electricity bill' }, // Nearing budget
  // Transport
  { id: 't6', userId: 'dummy', date: new Date(), category: 'Transport', amount: -8000, type: 'expense', description: 'Monthly metro pass' }, // At budget
  // Entertainment
  { id: 't7', userId: 'dummy', date: new Date(), category: 'Entertainment', amount: -1500, type: 'expense', description: 'Movie' },
  // Shopping
  { id: 't8', userId: 'dummy', date: new Date(), category: 'Shopping', amount: -5000, type: 'expense', description: 'New shirt' },
  // Non-budgeted expense
  { id: 't9', userId: 'dummy', date: new Date(), category: 'Gifts/Donations', amount: -1000, type: 'expense', description: 'Birthday gift' },
  // Income (should be ignored in expense calculation)
  { id: 't10', userId: 'dummy', date: new Date(), category: 'Salary', amount: 200000, type: 'income', description: 'Salary' },
];


export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<CategoryBudget[]>(DUMMY_BUDGET_LIMITS);
  const [isManageDialogOpen, setIsManageDialogOpen] = useState(false);

  const budgetStatus = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const monthlyExpenses = dummyTransactions.filter(t => {
      const transactionDate = t.date instanceof Date ? t.date : t.date.toDate();
      return t.type === 'expense' && transactionDate >= monthStart && transactionDate <= monthEnd;
    });

    const expensesByCategory = monthlyExpenses.reduce((acc, t) => {
      const category = t.category;
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += Math.abs(t.amount);
      return acc;
    }, {} as { [key: string]: number });

    return budgets.map(budget => {
      const spent = expensesByCategory[budget.category] || 0;
      const remaining = budget.limit - spent;
      const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;

      let status: 'healthy' | 'nearing' | 'over' = 'healthy';
      if (percentage > 100) {
        status = 'over';
      } else if (percentage >= 80) {
        status = 'nearing';
      }

      return {
        ...budget,
        spent,
        remaining,
        percentage,
        status,
      };
    });
  }, [budgets]);

  const totalBudgeted = useMemo(() => budgetStatus.reduce((sum, b) => sum + b.limit, 0), [budgetStatus]);
  const totalSpent = useMemo(() => budgetStatus.reduce((sum, b) => sum + b.spent, 0), [budgetStatus]);
  const overallPercentage = totalBudgeted > 0 ? (totalSpent / totalBudgeted) * 100 : 0;

  const getStatusColor = (status: 'healthy' | 'nearing' | 'over') => {
    switch (status) {
      case 'over':
        return 'text-destructive';
      case 'nearing':
        return 'text-orange-500';
      default:
        return 'text-positive';
    }
  };

  const getProgressIndicatorStyle = (status: 'healthy' | 'nearing' | 'over'): React.CSSProperties => {
    let colorVar = 'hsl(var(--primary))';
    if (status === 'over') {
        colorVar = 'hsl(var(--destructive))';
    } else if (status === 'nearing') {
        colorVar = 'hsl(var(--orange-500-hsl))';
    }
    return { backgroundColor: colorVar };
  };

  const handleSaveBudgets = (newBudgets: CategoryBudget[]) => {
    setBudgets(newBudgets);
    setIsManageDialogOpen(false);
  };

  return (
    <>
      <div className="grid auto-rows-max items-start gap-4 md:gap-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold flex items-center">
              <Target className="mr-2 h-6 w-6 text-primary" /> Monthly Budgets
            </h1>
            <p className="text-muted-foreground">Track your spending against your financial goals for this month.</p>
          </div>
          <Button onClick={() => setIsManageDialogOpen(true)}>
            <Settings className="mr-2 h-4 w-4" />
            Manage Budgets
          </Button>
        </div>
        
        <Card>
          <CardHeader>
              <CardTitle>Overall Budget Health</CardTitle>
              <CardDescription>A summary of your spending across all budget categories for the current month.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <Progress value={overallPercentage > 100 ? 100 : overallPercentage} className="h-4" />
              <div className="flex justify-between text-lg font-medium">
                  <span>Total Spent: ₹{totalSpent.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <span>Total Budgeted: ₹{totalBudgeted.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {budgetStatus.map((budget) => (
            <Card key={budget.category} className="flex flex-col">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">{budget.category}</CardTitle>
                <div className={cn("text-sm font-bold text-right", getStatusColor(budget.status))}>
                    {budget.status === 'over' 
                      ? `Over by ₹${Math.abs(budget.remaining).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
                      : `₹${budget.remaining.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Left`
                    }
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <Progress 
                  value={budget.percentage > 100 ? 100 : budget.percentage} 
                  className="h-3 [&>div]:"
                  indicatorStyle={getProgressIndicatorStyle(budget.status)}
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Spent: ₹{budget.spent.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <span>Budget: ₹{budget.limit.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </CardContent>
              {budget.status !== 'healthy' && (
                  <CardFooter className="text-xs pt-3 pb-4">
                      <div className={cn("flex items-center p-2 rounded-md w-full", 
                          budget.status === 'nearing' && 'bg-orange-500/10 text-orange-500', 
                          budget.status === 'over' && 'bg-destructive/10 text-destructive'
                      )}>
                          {budget.status === 'nearing' && <Info className="mr-2 h-4 w-4 flex-shrink-0" />}
                          {budget.status === 'over' && <AlertTriangle className="mr-2 h-4 w-4 flex-shrink-0" />}
                          <p>
                              {budget.status === 'nearing' && `You've used ${budget.percentage.toFixed(0)}% of your budget.`}
                              {budget.status === 'over' && `You are ${budget.percentage.toFixed(0)}% over your budget.`}
                          </p>
                      </div>
                  </CardFooter>
              )}
            </Card>
          ))}
        </div>
      </div>
      <ManageBudgetsDialog
        isOpen={isManageDialogOpen}
        onOpenChange={setIsManageDialogOpen}
        budgets={budgets}
        onSave={handleSaveBudgets}
      />
    </>
  );
}
