
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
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
      className="mx-auto w-full h-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel nameKey="name" />}
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={0} 
            outerRadius="70%" 
            labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
            label={({ name, percent, x, y, textAnchor, payload, dominantBaseline }) => {
              const displayPercent = (percent * 100).toFixed(0);
              if (parseFloat(displayPercent) < 5) { // Hide label for very small slices
                return null;
              }
            
              let displayName = name;
              const maxNameLength = 10; 
              if (name.length > maxNameLength) {
                displayName = name.substring(0, maxNameLength - 2) + "..";
              }
            
              const labelText = `${displayName} (${displayPercent}%)`;
              
              const jsFontSizeForSizing = 12; 
              const padding = 4; 
            
              const avgCharWidthMultiplier = 0.62; 
              const estimatedTextContentWidth = labelText.length * (jsFontSizeForSizing * avgCharWidthMultiplier);
              
              const rectWidth = estimatedTextContentWidth + 2 * padding;
              const rectHeight = jsFontSizeForSizing + 2 * padding;
            
              let calculatedRectX;
              if (textAnchor === 'start') {
                calculatedRectX = x - padding;
              } else if (textAnchor === 'end') {
                calculatedRectX = x - estimatedTextContentWidth - padding;
              } else { // middle
                calculatedRectX = x - (estimatedTextContentWidth / 2) - padding;
              }
              
              const calculatedRectY = y - rectHeight / 2; 
            
              return (
                <g>
                  <rect
                    x={calculatedRectX}
                    y={calculatedRectY}
                    width={rectWidth}
                    height={rectHeight}
                    rx="3" 
                    fill={payload.fill} // Label box fill remains the solid category color
                    stroke="hsl(var(--border))"
                    strokeWidth="1"
                  />
                  <text
                    x={x} 
                    y={y} 
                    fill="hsl(var(--primary-foreground))" 
                    textAnchor={textAnchor}
                    dominantBaseline={dominantBaseline || "middle"} 
                    className="text-[10px] sm:text-xs font-medium" 
                  >
                    {labelText}
                  </text>
                </g>
              );
            }}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-pie-${index}`} 
                fill="transparent" // Make segment fill transparent
                stroke={entry.fill} // Use category color for outline
                strokeWidth={2}     // Set outline thickness
              />
            ))}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

