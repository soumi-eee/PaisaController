
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell, Tooltip as RechartsTooltip } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent, // Keep ChartTooltipContent
  ChartTooltip // Keep ChartTooltip for consistency
} from "@/components/ui/chart"

interface PieChartDataItem {
  name: string;
  value: number;
  fill: string;
}

interface ExpenseCategoryPieChartProps {
  data: PieChartDataItem[];
}

export default function ExpenseCategoryPieChart({ data }: ExpenseCategoryPieChartProps) {
  const totalValue = React.useMemo(() => {
    return data.reduce((acc, curr) => acc + curr.value, 0)
  }, [data]);

  const dynamicChartConfig = React.useMemo(() =>
    data.reduce((acc, item) => {
      acc[item.name] = {
        label: item.name,
        color: item.fill,
      };
      return acc;
    }, {} as ChartConfig),
  [data]);


  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No expense data to display.
      </div>
    );
  }

  return (
    <ChartContainer
      config={dynamicChartConfig}
      className="mx-auto w-full h-full" // Removed aspect-square and max-h
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart margin={{ top: 20, right: 30, bottom: 20, left: 30 }}> {/* Added margins for labels */}
          <defs>
            {data.map((entry, index) => (
              <linearGradient
                key={`gradient-def-pie-${index}`}
                id={`gradient-pie-cell-${index}`}
                x1="0%" y1="0%" x2="0%" y2="100%"
              >
                <stop offset="0%" stopColor={entry.fill} stopOpacity={1} />
                <stop offset="100%" stopColor={entry.fill} stopOpacity={0.6} />
              </linearGradient>
            ))}
          </defs>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel nameKey="name" />}
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={0}
            outerRadius="70%" // Reduced to make space for labels
            strokeWidth={1}
            stroke="hsl(var(--border))"
            labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
            label={({ name, percent, x, y, textAnchor, dominantBaseline, payload }) => {
              const displayPercent = (percent * 100).toFixed(0);
              // Don't render label for very small slices to avoid clutter
              if (parseFloat(displayPercent) < 5) {
                return null;
              }
              return (
                <text
                  x={x}
                  y={y}
                  fill="hsl(var(--foreground))" // Use a consistent readable color
                  textAnchor={textAnchor}
                  dominantBaseline={dominantBaseline}
                  className="text-[10px] sm:text-xs font-medium"
                >
                  {`${name} (${displayPercent}%)`}
                </text>
              );
            }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-pie-${index}`} fill={`url(#gradient-pie-cell-${index})`} />
            ))}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

