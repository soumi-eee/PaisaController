
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell } from "recharts" // Removed RechartsTooltip as it's not used directly after legend removal

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip, // Kept for potential future use or if RechartsPieChart needs it implicitly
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
            strokeWidth={1}
            stroke="hsl(var(--border))"
            labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
            label={({ name, percent, x, y, textAnchor, payload, dominantBaseline }) => {
              const displayPercent = (percent * 100).toFixed(0);
              if (parseFloat(displayPercent) < 5) {
                return null;
              }
            
              let displayName = name;
              const maxNameLength = 12; // Max length for the category name part before truncation
              if (name.length > maxNameLength) {
                displayName = name.substring(0, maxNameLength - 2) + "..";
              }
            
              const labelText = `${displayName} (${displayPercent}%)`;
              
              // Assuming sm:text-xs (12px) is the target size for robust calculations.
              const jsFontSizeForSizing = 12; 
              const padding = 4; 
            
              // Average character width multiplier for Poppins font. This is an estimate.
              // 0.62 is a heuristic. Adjust if text consistently overflows or has too much padding.
              const avgCharWidthMultiplier = 0.62; 
              const estimatedTextContentWidth = labelText.length * (jsFontSizeForSizing * avgCharWidthMultiplier);
              
              const rectWidth = estimatedTextContentWidth + 2 * padding;
              const rectHeight = jsFontSizeForSizing + 2 * padding;
            
              let calculatedRectX;
              if (textAnchor === 'start') {
                // Text starts at x. Rect's left edge is 'padding' before x.
                calculatedRectX = x - padding;
              } else if (textAnchor === 'end') {
                // Text ends at x. Rect's left edge is 'estimatedTextContentWidth + padding' before x.
                calculatedRectX = x - estimatedTextContentWidth - padding;
              } else { // middle
                // Text is centered at x. Rect's left edge is 'half of estimatedTextContentWidth + padding' before x.
                calculatedRectX = x - (estimatedTextContentWidth / 2) - padding;
              }
              
              const calculatedRectY = y - rectHeight / 2; // Center rect vertically around y
            
              return (
                <g>
                  <rect
                    x={calculatedRectX}
                    y={calculatedRectY}
                    width={rectWidth}
                    height={rectHeight}
                    rx="3" // Rounded corners
                    fill={payload.fill} // Use the slice color for the box background
                    stroke="hsl(var(--border))"
                    strokeWidth="1"
                  />
                  <text
                    x={x} // Recharts provides x for text based on textAnchor
                    y={y} // Recharts provides y for text
                    fill="hsl(var(--primary-foreground))" // Use a color that contrasts well with slice colors
                    textAnchor={textAnchor}
                    dominantBaseline={dominantBaseline || "middle"} // Ensure vertical centering
                    className="text-[10px] sm:text-xs font-medium" // Tailwind classes for styling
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
