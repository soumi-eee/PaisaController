
"use client"

import { Area, AreaChart as RechartsAreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line, Tooltip as RechartsTooltip } from "recharts" // Added Area, RechartsAreaChart, RechartsTooltip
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
        <RechartsAreaChart // Changed from RechartsLineChart to RechartsAreaChart
          data={data} 
          margin={{ top: 5, right: 20, left: 20, bottom: 5 }} 
        >
          <defs>
            <linearGradient id="gradientIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-income)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="var(--color-income)" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="gradientExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-expenses)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="var(--color-expenses)" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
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
            tickMargin={5} 
            width={80} 
            domain={['auto', 'auto']} 
          />
          <ChartTooltip 
            cursor={true}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Area type="linear" dataKey="income" stroke="var(--color-income)" fillOpacity={1} fill="url(#gradientIncome)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          <Area type="linear" dataKey="expenses" stroke="var(--color-expenses)" fillOpacity={1} fill="url(#gradientExpenses)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          {/* Original Line components can be kept if you want a distinct line over the area, or removed if the Area stroke is sufficient */}
          {/* <Line type="linear" dataKey="income" stroke="var(--color-income)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} /> */}
          {/* <Line type="linear" dataKey="expenses" stroke="var(--color-expenses)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} /> */}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
