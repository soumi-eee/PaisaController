import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import RecentTransactionsList from '@/components/transactions/recent-transactions-list';
import ExpenseCategoryPieChart from '@/components/charts/expense-category-pie-chart';
import MonthlyTrendsBarChart from '@/components/charts/monthly-trends-bar-chart';
import type { Transaction } from '@/lib/types'; // Using the shared Transaction type

// Dummy data for now - will be replaced with Firestore data
const dummyTransactions: Transaction[] = [
  { id: '1', userId: 'dummyUser', date: new Date(2024, 6, 15), category: 'Groceries', amount: -50.75, type: 'expense', description: 'Weekly shopping' },
  { id: '2', userId: 'dummyUser', date: new Date(2024, 6, 14), category: 'Salary', amount: 2500, type: 'income', description: 'July Salary' },
  { id: '3', userId: 'dummyUser', date: new Date(2024, 6, 13), category: 'Utilities', amount: -120.00, type: 'expense', description: 'Electricity Bill' },
  { id: '4', userId: 'dummyUser', date: new Date(2024, 6, 12), category: 'Freelance', amount: 300, type: 'income', description: 'Project X' },
  { id: '5', userId: 'dummyUser', date: new Date(2024, 6, 11), category: 'Entertainment', amount: -35.50, type: 'expense', description: 'Movie tickets' },
];

const dummyExpenseData = [
  { name: 'Groceries', value: 50.75, fill: 'hsl(var(--chart-1))' },
  { name: 'Utilities', value: 120.00, fill: 'hsl(var(--chart-2))' },
  { name: 'Entertainment', value: 35.50, fill: 'hsl(var(--chart-3))' },
  { name: 'Shopping', value: 89.99, fill: 'hsl(var(--chart-4))' },
  { name: 'Rent', value: 1200.00, fill: 'hsl(var(--chart-5))' },
];

const dummyMonthlyData = [
  { month: 'Jan', income: 3000, expenses: 2000 },
  { month: 'Feb', income: 3200, expenses: 2200 },
  { month: 'Mar', income: 2800, expenses: 1900 },
  { month: 'Apr', income: 3500, expenses: 2500 },
  { month: 'May', income: 3300, expenses: 2300 },
  { month: 'Jun', income: 3700, expenses: 2100 },
];

export default function DashboardPage() {
  // These values would typically be calculated from Firestore data
  const currentBalance = 5850.25;
  const monthlyIncome = 3200.00;
  const monthlyExpenses = -1850.50;

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Balance</CardDescription>
            <CardTitle className="text-4xl">${currentBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {/* Based on the last 30 days */}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Monthly Income</CardDescription>
            <CardTitle className="text-4xl text-positive">${monthlyIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {/* +10% from last month */}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Monthly Expenses</CardDescription>
            <CardTitle className="text-4xl text-destructive">${Math.abs(monthlyExpenses).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {/* -5% from last month */}
            </div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Transactions</CardDescription>
            <CardTitle className="text-4xl">{dummyTransactions.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              This month
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Monthly Trends</CardTitle>
            <CardDescription>Income vs. Expenses over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <MonthlyTrendsBarChart data={dummyMonthlyData} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Expense Categories</CardTitle>
            <CardDescription>Breakdown of expenses by category for this month.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center"> {/* Centering pie chart */}
            <ExpenseCategoryPieChart data={dummyExpenseData} />
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader className="px-7">
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest financial activities.</CardDescription>
        </CardHeader>
        <CardContent>
          <RecentTransactionsList transactions={dummyTransactions.slice(0, 5)} /> {/* Show only first 5 for dashboard */}
        </CardContent>
      </Card>
    </div>
  );
}
