
"use client"

import { Line, LineChart as RechartsLineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip, 
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

interface LineChartDataItem {
  month: string;
  income: number;
  expenses: number;
}

interface MonthlyTrendsLineChartProps {
  data: LineChartDataItem[];
}

const chartConfig = {
  income: {
    label: "Income",
    color: "hsl(var(--chart-2))", 
  },
  expenses: {
    label: "Expenses",
    color: "hsl(var(--destructive))",
  },
} satisfies ChartConfig

export default function MonthlyTrendsLineChart({ data }: MonthlyTrendsLineChartProps) {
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
        <RechartsLineChart 
          data={data} 
          margin={{ top: 5, right: 20, left: 20, bottom: 5 }} // Adjusted margins for better label visibility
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
            tickMargin={5} // Reduced tickMargin for Y-axis to bring labels closer
            width={80} // Ensure enough width for Y-axis labels
            domain={['auto', 'auto']} // Let Recharts determine the domain automatically
          />
          <ChartTooltip 
            cursor={true}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Line type="monotone" dataKey="income" stroke="var(--color-income)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="expenses" stroke="var(--color-expenses)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
        </RechartsLineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
