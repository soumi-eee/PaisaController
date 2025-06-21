"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import RecentTransactionsList from '@/components/transactions/recent-transactions-list';
import ExpenseCategoryPieChart from '@/components/charts/expense-category-pie-chart';
import MonthlyTrendsLineChart from '@/components/charts/monthly-trends-line-chart';
import type { Transaction } from '@/lib/types'; 
import { Wallet, TrendingUp, TrendingDown, ListChecks, LineChart as LineChartIconLucide, PieChart as PieChartIcon, CalendarIcon } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import type { DateRange } from 'react-day-picker';
import { format, subDays, startOfMonth, endOfMonth } from 'date-fns';
import { cn } from '@/lib/utils';

// Dummy data for now - will be replaced with Firestore data
const dummyTransactions: Transaction[] = [
  // Original Data (for this-month filter)
  { id: '1', userId: 'dummyUser', date: new Date(), category: 'Groceries', amount: -5075, type: 'expense', description: 'Weekly shopping' },
  { id: '2', userId: 'dummyUser', date: new Date(), category: 'Salary', amount: 250000, type: 'income', description: 'July Salary' },
  // New Data for filtering demo
  { id: '3', userId: 'dummyUser', date: subDays(new Date(), 2), category: 'Dining Out', amount: -2500, type: 'expense', description: 'Dinner' },
  { id: '4', userId: 'dummyUser', date: subDays(new Date(), 4), category: 'Shopping', amount: -8000, type: 'expense', description: 'New shoes' },
  { id: '5', userId: 'dummyUser', date: subDays(new Date(), 8), category: 'Gift', amount: 5000, type: 'income', description: 'Birthday gift' },
  { id: '6', userId: 'dummyUser', date: subDays(new Date(), 12), category: 'Transport', amount: -1500, type: 'expense', description: 'Cab fare' },
  { id: '7', userId: 'dummyUser', date: new Date(2024, 5, 15), category: 'Freelance', amount: 30000, type: 'income', description: 'Project X (Last Month)' },
];

const dummyExpenseData = [
  { name: 'Groceries', value: 45075, fill: 'hsl(var(--chart-1))' },
  { name: 'Utilities', value: 22000, fill: 'hsl(var(--chart-2))' },
  { name: 'Entertainment', value: 13550, fill: 'hsl(var(--chart-3))' },
  { name: 'Shopping', value: 18999, fill: 'hsl(var(--chart-4))' },
  { name: 'Rent', value: 120000, fill: 'hsl(var(--chart-5))' },
  { name: 'Transport', value: 15000, fill: 'hsl(var(--chart-1))'},
  { name: 'Food', value: 25000, fill: 'hsl(var(--chart-2))' },
];

const dummyMonthlyData = [
  { month: 'Jan', income: 300000, expenses: 200000 },
  { month: 'Feb', income: 320000, expenses: 220000 },
  { month: 'Mar', income: 280000, expenses: 190000 },
  { month: 'Apr', income: 350000, expenses: 250000 },
  { month: 'May', income: 330000, expenses: 230000 },
  { month: 'Jun', income: 370000, expenses: 210000 },
];

export default function DashboardPage() {
  // These values would typically be calculated from Firestore data
  const currentBalance = 585025;
  const monthlyIncome = 320000;
  const monthlyExpenses = -185050;
  
  const [filter, setFilter] = useState('this-month');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    let startDate: Date, endDate: Date;

    switch (filter) {
      case 'last-5-days':
        startDate = subDays(now, 4); // Includes today
        endDate = now;
        break;
      case 'last-10-days':
        startDate = subDays(now, 9); // Includes today
        endDate = now;
        break;
      case 'custom':
        if (dateRange?.from) {
          startDate = dateRange.from;
          endDate = dateRange.to || dateRange.from;
        } else {
          return []; // If custom is selected but no date is chosen, show nothing
        }
        break;
      case 'this-month':
      default:
        startDate = startOfMonth(now);
        endDate = endOfMonth(now);
        break;
    }
    
    // Create new Date objects for start and end to avoid mutating other dates
    const start = new Date(startDate.setHours(0, 0, 0, 0));
    const end = new Date(endDate.setHours(23, 59, 59, 999));

    return dummyTransactions.filter(t => {
        const transactionDate = t.date instanceof Date ? t.date : t.date.toDate();
        return transactionDate >= start && transactionDate <= end;
    });
  }, [filter, dateRange]);


  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardDescription>Current Balance</CardDescription>
              <CardTitle className="text-4xl">₹{currentBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
            </div>
            <Wallet className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {/* Based on the last 30 days */}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardDescription>Monthly Income</CardDescription>
              <CardTitle className="text-4xl text-positive">₹{monthlyIncome.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
            </div>
            <TrendingUp className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {/* +10% from last month */}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardDescription>Monthly Expenses</CardDescription>
              <CardTitle className="text-4xl text-destructive">₹{Math.abs(monthlyExpenses).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
            </div>
            <TrendingDown className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {/* -5% from last month */}
            </div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardDescription>Total Transactions</CardDescription>
              <CardTitle className="text-4xl">{filteredTransactions.length}</CardTitle>
            </div>
            <ListChecks className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              In selected period
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Monthly Spends</CardTitle>
              <CardDescription>Income vs. Expenses over the last 6 months.</CardDescription>
            </div>
            <LineChartIconLucide className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent className="pl-2 h-[350px]">
            <MonthlyTrendsLineChart data={dummyMonthlyData} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Expense Categories</CardTitle>
              <CardDescription>Breakdown of expenses by category for this month.</CardDescription>
            </div>
            <PieChartIcon className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent className="flex justify-center h-[350px]">
            <ExpenseCategoryPieChart data={dummyExpenseData} />
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader className="px-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your latest financial activities.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Select value={filter} onValueChange={(value) => { setFilter(value); if (value !== 'custom') setDateRange(undefined); }}>
                    <SelectTrigger className="w-auto sm:w-[180px]">
                        <SelectValue placeholder="Filter by date" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="this-month">This Month</SelectItem>
                        <SelectItem value="last-5-days">Last 5 Days</SelectItem>
                        <SelectItem value="last-10-days">Last 10 Days</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                </Select>
                {filter === 'custom' && (
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                        "w-full sm:w-[240px] justify-start text-left font-normal",
                        !dateRange && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange?.from ? (
                        dateRange.to ? (
                            <>
                            {format(dateRange.from, "LLL dd, y")} -{" "}
                            {format(dateRange.to, "LLL dd, y")}
                            </>
                        ) : (
                            format(dateRange.from, "LLL dd, y")
                        )
                        ) : (
                        <span>Pick a date range</span>
                        )}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="end">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={dateRange?.from}
                        selected={dateRange}
                        onSelect={setDateRange}
                        numberOfMonths={2}
                        disabled={(date) => date > new Date() || date < new Date("2000-01-01")}
                    />
                    </PopoverContent>
                </Popover>
                )}
            </div>
        </CardHeader>
        <CardContent>
          <RecentTransactionsList transactions={filteredTransactions.slice(0, 5)} />
        </CardContent>
      </Card>
    </div>
  );
}
