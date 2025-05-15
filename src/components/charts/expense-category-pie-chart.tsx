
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
        color: item.fill, // Use the original fill for legend/tooltip if needed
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
            innerRadius={0} // Makes it a full pie chart
            outerRadius="70%" // Reduced to make space for external labels
            paddingAngle={2} // Added paddingAngle for gaps
            labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
            label={({ name, percent, x, y, textAnchor, payload, dominantBaseline }) => {
              const displayPercent = (percent * 100).toFixed(0);
              // Don't render label if percent is too small, to avoid clutter
              if (parseFloat(displayPercent) < 5) {
                return null;
              }

              let displayName = name;
              const maxNameLength = 10; // Max length for category name in label
              if (name.length > maxNameLength) {
                displayName = name.substring(0, maxNameLength - 2) + "..";
              }

              const labelText = `${displayName} (${displayPercent}%)`;
              
              // Estimate box size based on text length
              // These are approximations and might need fine-tuning based on font and exact styling
              const jsFontSizeForSizing = 12; // Corresponds to sm:text-xs
              const padding = 4; // Padding around the text inside the box

              // Avg char width multiplier can be adjusted for Poppins or specific character sets
              const avgCharWidthMultiplier = 0.62; 
              const estimatedTextContentWidth = labelText.length * (jsFontSizeForSizing * avgCharWidthMultiplier);
              
              const rectWidth = estimatedTextContentWidth + 2 * padding;
              const rectHeight = jsFontSizeForSizing + 2 * padding;

              // Calculate rectangle position based on text anchor point
              let calculatedRectX;
              if (textAnchor === 'start') {
                calculatedRectX = x - padding;
              } else if (textAnchor === 'end') {
                calculatedRectX = x - estimatedTextContentWidth - padding;
              } else { // middle (should ideally not happen with labelLine usually)
                calculatedRectX = x - (estimatedTextContentWidth / 2) - padding;
              }
              
              // Adjust y for vertical centering of the box around the text's y
              const calculatedRectY = y - rectHeight / 2; 

              return (
                <g>
                  <rect
                    x={calculatedRectX}
                    y={calculatedRectY}
                    width={rectWidth}
                    height={rectHeight}
                    rx="3" // Rounded corners for the box
                    fill={payload.stroke} // Use the stroke color (category color) for box fill
                    stroke="hsl(var(--border))" // Border for the box itself
                    strokeWidth="1"
                  />
                  <text
                    x={x} 
                    y={y} 
                    fill="hsl(var(--primary-foreground))" // Text color, ensure contrast with box fill
                    textAnchor={textAnchor}
                    dominantBaseline={dominantBaseline || "middle"} // Ensure vertical alignment
                    className="text-[10px] sm:text-xs font-medium" // Tailwind class for font size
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
                fill="transparent" // Makes the slice itself transparent
                stroke={entry.fill} // Uses original data's fill for the stroke (outline)
                strokeWidth={2}     // Make outline visible
              />
            ))}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

