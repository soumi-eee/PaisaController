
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
  year: string;
  income: number;
  expenses: number;
}

interface YearlySummaryBarChartProps {
  data: BarChartDataItem[];
}

const chartConfig = {
  income: {
    label: "Total Income",
    color: "hsl(var(--chart-2))", 
  },
  expenses: {
    label: "Total Expenses",
    color: "hsl(var(--destructive))",
  },
} satisfies ChartConfig

export default function YearlySummaryBarChart({ data }: YearlySummaryBarChartProps) {
   if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-muted-foreground">
        No yearly data to display.
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart 
          data={data} 
          margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="year"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis
            tickFormatter={(value) => value === 0 ? '₹0' : `₹${(Number(value) / 100000).toLocaleString('en-IN')}L`}
            tickLine={false}
            axisLine={false}
            tickMargin={5}
            width={80}
            domain={['auto', 'auto']}
          />
          <ChartTooltip 
            cursor={true}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} barSize={30} />
          <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[4, 4, 0, 0]} barSize={30} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
