
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import MonthlyTrendsLineChart from '@/components/charts/monthly-trends-line-chart'; 
import YearlySummaryBarChart from '@/components/charts/yearly-summary-bar-chart';
import CategorySpendingLineChart from '@/components/charts/category-spending-line-chart';
import { 
  FileText, 
  TrendingUp, 
  CalendarClock,
  PiggyBank,
  FileDown
} from 'lucide-react';

const dummyMonthlyData = [
  { month: 'Jan', income: 300000, expenses: 200000 },
  { month: 'Feb', income: 320000, expenses: 220000 },
  { month: 'Mar', income: 280000, expenses: 190000 },
  { month: 'Apr', income: 350000, expenses: 250000 },
  { month: 'May', income: 330000, expenses: 230000 },
  { month: 'Jun', income: 370000, expenses: 210000 },
  { month: 'Jul', income: 410000, expenses: 240000 },
  { month: 'Aug', income: 340000, expenses: 200000 },
];

// New dummy data for yearly summary
const dummyYearlyData = [
  { year: '2023', income: 3800000, expenses: 2500000 },
  { year: '2024', income: 4200000, expenses: 2900000 },
];

// New dummy data for category spending trends
const dummyCategoryTrends: { [key: string]: { month: string; value: number }[] } = {
  'Groceries': [
    { month: 'Jan', value: 35000 }, { month: 'Feb', value: 38000 }, { month: 'Mar', value: 32000 }, 
    { month: 'Apr', value: 40000 }, { month: 'May', value: 37000 }, { month: 'Jun', value: 41000 }
  ],
  'Dining Out': [
    { month: 'Jan', value: 12000 }, { month: 'Feb', value: 15000 }, { month: 'Mar', value: 18000 }, 
    { month: 'Apr', value: 13000 }, { month: 'May', value: 16000 }, { month: 'Jun', value: 14000 }
  ],
  'Transport': [
    { month: 'Jan', value: 8000 }, { month: 'Feb', value: 8500 }, { month: 'Mar', value: 7800 }, 
    { month: 'Apr', value: 9000 }, { month: 'May', value: 8200 }, { month: 'Jun', value: 8800 }
  ],
   'Utilities': [
    { month: 'Jan', value: 15000 }, { month: 'Feb', value: 16000 }, { month: 'Mar', value: 15500 }, 
    { month: 'Apr', value: 17000 }, { month: 'May', value: 16500 }, { month: 'Jun', value: 18000 }
  ],
};

const expenseCategories = Object.keys(dummyCategoryTrends);

export default function ReportsPage() {
  const [selectedCategory, setSelectedCategory] = useState(expenseCategories[0]);

  const savingsRate = useMemo(() => {
    const latestMonth = dummyMonthlyData[dummyMonthlyData.length - 1];
    if (!latestMonth || latestMonth.income === 0) return 0;
    const savings = latestMonth.income - latestMonth.expenses;
    return (savings / latestMonth.income) * 100;
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div className="flex items-center">
            <FileText className="mr-2 h-6 w-6 text-primary" />
            <h1 className="text-2xl font-semibold">Financial Reports</h1>
        </div>
        <Button onClick={handlePrint}>
            <FileDown className="mr-2 h-4 w-4" />
            Print / Save as PDF
        </Button>
      </div>
      <p className="text-muted-foreground print:hidden">
        Visualize your financial data to gain insights into your spending and income patterns.
      </p>

      {/* Main Charts */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Monthly Income vs. Expenses</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="pl-2 h-[350px]">
            <MonthlyTrendsLineChart data={dummyMonthlyData} /> 
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Yearly Financial Summary</CardTitle>
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="pl-2 h-[350px]">
            <YearlySummaryBarChart data={dummyYearlyData} />
          </CardContent>
        </Card>
      </div>

      {/* Category and Savings Analysis */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base font-medium">Category Spending Trends</CardTitle>
                <CardDescription className="text-sm">Track spending for a category over time.</CardDescription>
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-[180px] print:hidden">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {expenseCategories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="pl-2 h-[300px]">
            <CategorySpendingLineChart 
              data={dummyCategoryTrends[selectedCategory]} 
              category={selectedCategory}
            />
          </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">Savings Analysis</CardTitle>
                <PiggyBank className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex flex-col justify-center items-center h-[300px] gap-4">
                <p className="text-muted-foreground">Latest Monthly Savings Rate</p>
                <div className="relative h-32 w-32">
                    <svg className="h-full w-full" viewBox="0 0 36 36">
                        <path className="text-muted/20" stroke="currentColor" strokeWidth="3" fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="text-primary" stroke="currentColor" strokeWidth="3" strokeDasharray={`${savingsRate.toFixed(0)}, 100`} strokeLinecap="round" fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold">{savingsRate.toFixed(0)}%</span>
                    </div>
                </div>
                 <p className="text-sm text-center text-muted-foreground max-w-xs">
                    This is your savings rate for the last recorded month. Full goal tracking will be implemented soon.
                </p>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
