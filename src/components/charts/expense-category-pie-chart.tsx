
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell } from "recharts" // Removed RechartsTooltip as ShadcnChartTooltip handles it

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip as ShadcnChartTooltip, // Using Shadcn's ChartTooltip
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

  // Create chartConfig dynamically from data for the legend and tooltips
  const dynamicChartConfig = React.useMemo(() =>
    data.reduce((acc, item) => {
      acc[item.name] = {
        label: item.name, // Used by ChartLegendContent and ChartTooltipContent
        color: item.fill, // Used by ChartLegendContent for icon color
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
      config={dynamicChartConfig} // Pass the dynamic config
      className="mx-auto aspect-square max-h-[300px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart>
          <ShadcnChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel nameKey="name" />} // nameKey refers to the 'name' property in your data items
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name" // Essential for legend and tooltip to identify slices
            innerRadius="50%"
            outerRadius="80%"
            strokeWidth={2}
            labelLine={false} // We are placing labels directly on slices
            label={({
              cx,
              cy,
              midAngle,
              innerRadius = 0,
              outerRadius = 0,
              value, // direct value of the slice
              index, // index in the data array
              percent, // percent of the slice (0 to 1)
            }) => {
              const RADIAN = Math.PI / 180;
              // Position labels closer to the center of the slice segment for better fit
              const radius = innerRadius + (outerRadius - innerRadius) * 0.6; 
              const x = cx + radius * Math.cos(-midAngle * RADIAN);
              const y = cy + radius * Math.sin(-midAngle * RADIAN);
              const displayPercent = (percent * 100).toFixed(0);

              // Only show label if the slice is large enough (e.g., > 7%)
              if (parseFloat(displayPercent) < 8) return null;

              return (
                <text
                  x={x}
                  y={y}
                  className="fill-accent-foreground text-[10px] font-medium sm:text-xs" // Using accent-foreground for visibility
                  textAnchor="middle" // Center the text
                  dominantBaseline="central"
                >
                  {/* Display category name if it fits, otherwise just percent. Consider abbreviating name. */}
                  {/* For simplicity here, we just show name and percent. */}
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
            content={<ChartLegendContent nameKey="name" className="text-xs" />} // nameKey to match data property
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{paddingTop: '20px'}} // Add some padding to avoid overlap if labels are long
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

