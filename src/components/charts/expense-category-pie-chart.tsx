
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell } from "recharts" 

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip, 
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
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
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel nameKey="name" />} 
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name" 
            innerRadius={0} // Changed from "50%" to 0 for a full pie chart
            outerRadius="80%"
            strokeWidth={2}
            labelLine={false} 
            label={({
              cx,
              cy,
              midAngle,
              innerRadius = 0, // innerRadius is now 0
              outerRadius = 0,
              value, 
              index, 
              percent, 
            }) => {
              const RADIAN = Math.PI / 180;
              // Position labels closer to the edge of the slice segment for better fit in a full pie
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
                  {data[index].name.length > 8 ? `${displayPercent}%` : `${data[index].name}`}
                  {data[index].name.length <= 8 && <tspan dy="1.2em" x={x}>{`${displayPercent}%`}</tspan>}
                </text>
              );
            }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.name}-${index}`} fill={entry.fill} />
            ))}
          </Pie>
           <ChartLegend
            content={<ChartLegendContent nameKey="name" className="text-xs" />} 
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{paddingTop: '20px'}} 
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

