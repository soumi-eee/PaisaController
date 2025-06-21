
"use client"

import * as React from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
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
  value: number;
}

interface CategorySpendingLineChartProps {
  data: LineChartDataItem[];
  category: string;
}


export default function CategorySpendingLineChart({ data, category }: CategorySpendingLineChartProps) {
   const chartConfig = {
    value: { // Use a static key 'value' which matches the Area's dataKey
      label: category,
      color: "hsl(var(--chart-1))",
    },
  } satisfies ChartConfig;

   if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available for this category.
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data} 
          margin={{ top: 5, right: 20, left: 20, bottom: 5 }} 
        >
           <defs>
            <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-value)"
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor="var(--color-value)"
                stopOpacity={0.1}
              />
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
            tickFormatter={(value) => value === 0 ? '₹0' : `₹${(Number(value) / 1000).toLocaleString('en-IN')}k`}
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
          <Area
            dataKey="value"
            type="monotone"
            stroke="var(--color-value)"
            fill="url(#fillValue)"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
