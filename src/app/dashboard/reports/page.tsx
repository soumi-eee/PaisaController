
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import ExpenseCategoryPieChart from '@/components/charts/expense-category-pie-chart';
import MonthlyTrendsLineChart from '@/components/charts/monthly-trends-line-chart'; 
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  FileText, 
  TrendingUp, 
  PieChart as PieChartIcon, 
  CalendarClock,
  PiggyBank,
  Landmark,
  FileDown
} from 'lucide-react';

// Dummy data for reports page
const dummyExpenseData = [
  { name: 'Groceries', value: 400, fill: 'hsl(var(--chart-1))' },
  { name: 'Utilities', value: 150, fill: 'hsl(var(--chart-2))' },
  { name: 'Transport', value: 100, fill: 'hsl(var(--chart-3))' },
  { name: 'Entertainment', value: 200, fill: 'hsl(var(--chart-4))' },
  { name: 'Health', value: 80, fill: 'hsl(var(--chart-5))' },
  { name: 'Other', value: 50, fill: 'hsl(var(--chart-1))' }, // cycle colors
];

const dummyMonthlyData = [
  { month: 'Jan', income: 3000, expenses: 2000 },
  { month: 'Feb', income: 3200, expenses: 2200 },
  { month: 'Mar', income: 2800, expenses: 1900 },
  { month: 'Apr', income: 3500, expenses: 2500 },
  { month: 'May', income: 3300, expenses: 2300 },
  { month: 'Jun', income: 3700, expenses: 2100 },
  { month: 'Jul', income: 3100, expenses: 2400 },
  { month: 'Aug', income: 3400, expenses: 2000 },
];

const upcomingFeatures = [
  {
    title: "Yearly Summary & Comparison",
    icon: CalendarClock,
    description: "Get a year-over-year view of your finances. Compare income, expenses, and savings to track your long-term progress."
  },
  {
    title: "Category Spending Trends",
    icon: TrendingUp,
    description: "Dive deep into individual categories. See how your spending on groceries, dining out, or shopping changes over time."
  },
  {
    title: "Savings Rate & Goals",
    icon: PiggyBank,
    description: "Define savings goals and monitor your savings rate. We'll help you stay on track to reach your financial milestones."
  },
  {
    title: "Net Worth Tracking",
    icon: Landmark,
    description: "Connect your assets and liabilities to get a complete picture of your net worth and see how it grows over time."
  },
  {
    title: "Customizable Report Generation",
    icon: FileDown,
    description: "Generate and export custom PDF reports for specific date ranges, categories, or accounts for your personal records or sharing."
  }
];

export default function ReportsPage() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex items-center">
        <FileText className="mr-2 h-6 w-6 text-primary" />
        <h1 className="text-2xl font-semibold">Financial Reports</h1>
      </div>
      <p className="text-muted-foreground">
        Visualize your financial data to gain insights into your spending and income patterns.
      </p>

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
            <CardTitle className="text-base font-medium">Expense Breakdown</CardTitle>
            <PieChartIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="flex justify-center h-[350px]">
            <ExpenseCategoryPieChart data={dummyExpenseData} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>More Reports Coming Soon</CardTitle>
            <CardDescription>We're constantly working on new features to give you deeper insights. Here's what's next:</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {upcomingFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-base">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-primary" />
                      {feature.title}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pl-8 text-muted-foreground">
                    {feature.description}
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
