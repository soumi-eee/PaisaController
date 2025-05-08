"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { PieChart, PlusCircle, Target } from 'lucide-react';

// Dummy data for budget items
const dummyBudgets = [
  { id: '1', name: 'Groceries', allocated: 40000, spent: 25075, remaining: 14925 },
  { id: '2', name: 'Dining Out', allocated: 15000, spent: 16550, remaining: -1550 },
  { id: '3', name: 'Entertainment', allocated: 10000, spent: 7500, remaining: 2500 },
  { id: '4', name: 'Transport', allocated: 8000, spent: 8000, remaining: 0 },
];

export default function BudgetsPage() {
  const handleAddBudget = () => {
    alert('Add new budget functionality (Coming Soon).');
  };

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold flex items-center">
            <Target className="mr-2 h-6 w-6 text-primary" /> Budgets
          </h1>
          <p className="text-muted-foreground">Track your spending against your financial goals.</p>
        </div>
        <Button onClick={handleAddBudget} disabled>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Budget (Soon)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Budget Overview</CardTitle>
          <CardDescription>This feature is currently under development. Here's a preview of what's to come:</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {dummyBudgets.map((budget) => (
            <div key={budget.id} className="space-y-2 p-4 border rounded-lg shadow-sm">
              <div className="flex justify-between items-center">
                <h3 className="font-medium">{budget.name}</h3>
                <span className={`text-sm font-semibold ${budget.remaining < 0 ? 'text-destructive' : 'text-positive'}`}>
                  {budget.remaining >= 0 ? `₹${budget.remaining.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} left` : `₹${Math.abs(budget.remaining).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} over`}
                </span>
              </div>
              <Progress value={(budget.spent / budget.allocated) * 100} className="h-3" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Spent: ₹{budget.spent.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <span>Allocated: ₹{budget.allocated.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>
          ))}
          <div className="text-center py-6">
            <PieChart className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
            <p className="text-muted-foreground">
              Full budget management, including setting up custom budgets, tracking progress with charts, and receiving alerts, will be available soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
