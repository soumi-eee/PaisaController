
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell, Tooltip as RechartsTooltip } from "recharts"

import {
  ChartConfig,
  ChartContainer,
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
          <RechartsTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel nameKey="name" />}
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={0} 
            outerRadius="70%" // Adjusted for external labels
            strokeWidth={1}
            stroke="hsl(var(--border))"
            labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
            label={({ name, percent, x, y, textAnchor, payload, dominantBaseline: _dominantBaseline, ...props }) => {
              const displayPercent = (percent * 100).toFixed(0);
              // Don't render label for very small slices to avoid clutter
              if (parseFloat(displayPercent) < 5) {
                return null;
              }

              const labelText = `${name} (${displayPercent}%)`;
              const fontSize = 10; // Corresponds to text-[10px]
              const padding = 4;
              
              // Estimate text width (adjust charWidth as needed for Poppins font)
              const charWidthEstimate = 6; // Average width of a character in pixels
              const estimatedTextWidth = labelText.length * charWidthEstimate;
              
              const rectWidth = estimatedTextWidth + 2 * padding;
              const rectHeight = fontSize + 2 * padding;
              
              let rectX = x;
              // Adjust rectX based on textAnchor so text is inside the rect
              if (textAnchor === 'start') {
                rectX = x - padding;
              } else if (textAnchor === 'end') {
                rectX = x - estimatedTextWidth - padding;
              } else { // middle
                rectX = x - estimatedTextWidth / 2 - padding;
              }
              
              // Assuming y is the vertical center of the text due to dominantBaseline="middle"
              const rectY = y - rectHeight / 2;

              return (
                <g>
                  <rect
                    x={rectX}
                    y={rectY}
                    width={rectWidth}
                    height={rectHeight}
                    rx="3" // Rounded corners for the box
                    fill={payload.fill} // Use the slice color for the box background
                    stroke="hsl(var(--border))"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={y}
                    fill="hsl(var(--card-foreground))" // Text color - kept as card-foreground for now
                    textAnchor={textAnchor}
                    dominantBaseline="middle" // Explicitly set for better y centering
                    className="text-[10px] sm:text-xs font-medium"
                  >
                    {labelText}
                  </text>
                </g>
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

