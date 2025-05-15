
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import RecentTransactionsList from '@/components/transactions/recent-transactions-list';
import ExpenseCategoryPieChart from '@/components/charts/expense-category-pie-chart';
import MonthlyTrendsLineChart from '@/components/charts/monthly-trends-line-chart'; // Changed from BarChart
import type { Transaction } from '@/lib/types'; // Using the shared Transaction type
import { Wallet, TrendingUp, TrendingDown, ListChecks, LineChart as LineChartIconLucide, PieChart as PieChartIcon } from 'lucide-react'; // Renamed LineChart to LineChartIconLucide to avoid conflict

// Dummy data for now - will be replaced with Firestore data
const dummyTransactions: Transaction[] = [
  { id: '1', userId: 'dummyUser', date: new Date(2024, 6, 15), category: 'Groceries', amount: -5075, type: 'expense', description: 'Weekly shopping' },
  { id: '2', userId: 'dummyUser', date: new Date(2024, 6, 14), category: 'Salary', amount: 250000, type: 'income', description: 'July Salary' },
  { id: '3', userId: 'dummyUser', date: new Date(2024, 6, 13), category: 'Utilities', amount: -12000, type: 'expense', description: 'Electricity Bill' },
  { id: '4', userId: 'dummyUser', date: new Date(2024, 6, 12), category: 'Freelance', amount: 30000, type: 'income', description: 'Project X' },
  { id: '5', userId: 'dummyUser', date: new Date(2024, 6, 11), category: 'Entertainment', amount: -3550, type: 'expense', description: 'Movie tickets' },
];

const dummyExpenseData = [
  { name: 'Groceries', value: 45075, fill: 'hsl(var(--chart-1))' },
  { name: 'Utilities', value: 22000, fill: 'hsl(var(--chart-2))' },
  { name: 'Entertainment', value: 13550, fill: 'hsl(var(--chart-3))' },
  { name: 'Shopping', value: 18999, fill: 'hsl(var(--chart-4))' },
  { name: 'Rent', value: 120000, fill: 'hsl(var(--chart-5))' },
  { name: 'Transport', value: 15000, fill: 'hsl(var(--chart-1))'}, // Added to ensure some data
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
              <CardTitle className="text-4xl">{dummyTransactions.length}</CardTitle>
            </div>
            <ListChecks className="h-8 w-8 text-primary" />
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
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Monthly Spends</CardTitle>
              <CardDescription>Income vs. Expenses over the last 6 months.</CardDescription>
            </div>
            <LineChartIconLucide className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent className="pl-2">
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
