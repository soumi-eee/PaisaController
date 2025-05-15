
"use client"

import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip, 
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

interface BarChartDataItem {
  month: string;
  income: number;
  expenses: number;
}

interface MonthlyTrendsBarChartProps {
  data: BarChartDataItem[];
}

const chartConfig = {
  income: {
    label: "Income",
    color: "hsl(var(--chart-2))", 
  },
  expenses: {
    label: "Expenses",
    color: "hsl(var(--destructive))", // Use destructive color for expenses
  },
} satisfies ChartConfig

export default function MonthlyTrendsBarChart({ data }: MonthlyTrendsBarChartProps) {
   if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-muted-foreground">
        No monthly data to display.
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart 
          data={data} 
          margin={{ top: 5, right: 20, left: 20, bottom: 5 }} // Adjusted margins
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            tickFormatter={(value) => value === 0 ? '₹0' : `₹${(value / 1000).toLocaleString('en-IN')}k`}
            tickLine={false}
            axisLine={false}
            tickMargin={5} // Reduced tickMargin
            width={80} // Increased width for Y-axis labels
            domain={['auto', 'auto']}
          />
          <ChartTooltip 
            cursor={true}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} barSize={20} />
          <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[4, 4, 0, 0]} barSize={20} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
