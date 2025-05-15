
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell } from "recharts" 

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  // ChartLegend, // Removed
  // ChartLegendContent, // Removed
} from "@/components/ui/chart"

interface PieChartDataItem {
  name: string;
  value: number;
  fill: string; // This should be the base color, e.g., 'hsl(var(--chart-1))'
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
        color: item.fill, // Legend would use this solid base color
      };
      return acc;
    }, {} as ChartConfig),
  [data]);


  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-muted-foreground">
        No expense data to display.
      </div>
    );
  }

  return (
    <ChartContainer
      config={dynamicChartConfig} 
      className="mx-auto aspect-square max-h-[300px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart>
          <defs>
            {data.map((entry, index) => (
              <linearGradient 
                key={`gradient-def-pie-${index}`} 
                id={`gradient-pie-cell-${index}`} 
                x1="0%" y1="0%" x2="0%" y2="100%" // Vertical gradient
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
            outerRadius="80%"
            strokeWidth={1} 
            stroke="hsl(var(--border))" 
            labelLine={false} 
            label={({
              cx,
              cy,
              midAngle,
              innerRadius = 0, 
              outerRadius = 0,
              value, 
              index, 
              percent, 
            }) => {
              const RADIAN = Math.PI / 180;
              const radius = outerRadius * 0.7; 
              const x = cx + radius * Math.cos(-midAngle * RADIAN);
              const y = cy + radius * Math.sin(-midAngle * RADIAN);
              const displayPercent = (percent * 100).toFixed(0);

              if (parseFloat(displayPercent) < 8) return null;

              return (
                <text
                  x={x}
                  y={y}
                  className="fill-accent-foreground text-[10px] font-medium sm:text-xs" 
                  textAnchor="middle" 
                  dominantBaseline="central"
                >
                  {data[index].name.length > 10 ? `${displayPercent}%` : `${data[index].name}`}
                  {data[index].name.length <= 10 && <tspan dy="1.2em" x={x}>{`${displayPercent}%`}</tspan>}
                </text>
              );
            }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-pie-${index}`} fill={`url(#gradient-pie-cell-${index})`} />
            ))}
          </Pie>
           {/* 
           <ChartLegend
            content={<ChartLegendContent nameKey="name" className="text-xs" />} 
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{paddingTop: '20px'}} 
          /> 
          */}
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

