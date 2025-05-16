
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell, Tooltip as RechartsTooltip } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent, // This is the component we pass the formatter to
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
          <RechartsTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                hideLabel // Hides the overall tooltip title, which is fine for pie charts
                nameKey="name" // Uses the 'name' property from your data for the label part
                formatter={(value, name, item) => {
                  // value: the numeric value of the slice (e.g., 45075)
                  // name: the category name (e.g., "Groceries")
                  // item: the Recharts payload entry for this slice. item.payload.fill has the original fill color.
                  return (
                    <div className="flex items-center w-full" key={name}>
                      <span
                        className="w-2.5 h-2.5 rounded-full mr-2 shrink-0 bg-[var(--indicator-color)]"
                        style={{ "--indicator-color": item.payload.fill } as React.CSSProperties}
                      />
                      <span className="text-muted-foreground truncate">{name}</span>
                      <span className="font-mono font-medium text-foreground ml-3">
                        {typeof value === 'number' ? value.toLocaleString() : value}
                      </span>
                    </div>
                  );
                }}
              />
            }
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={0}
            outerRadius="70%"
            paddingAngle={0}
            labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
            label={({ name, percent, x, y, textAnchor, payload, dominantBaseline }) => {
              const displayPercent = (percent * 100).toFixed(0);

              if (parseFloat(displayPercent) < 5) {
                return null;
              }

              let displayName = name;
              const maxNameLength = 8; // Adjusted for better fit
              if (name.length > maxNameLength) {
                displayName = name.substring(0, maxNameLength - 2) + "..";
              }

              const labelText = `${displayName} (${displayPercent}%)`;

              const jsFontSizeForSizing = 10; // Corresponds to text-[10px]
              const padding = 4;
              const avgCharWidthMultiplier = 0.65; // Adjusted for Poppins potentially
              const estimatedTextContentWidth = labelText.length * (jsFontSizeForSizing * avgCharWidthMultiplier);

              const rectWidth = estimatedTextContentWidth + 2 * padding;
              const rectHeight = jsFontSizeForSizing + 2 * padding + 2; // +2 for a bit more vertical room

              let calculatedRectX;
              if (textAnchor === 'start') {
                calculatedRectX = x - padding;
              } else if (textAnchor === 'end') {
                calculatedRectX = x - estimatedTextContentWidth - padding;
              } else { // approx 'middle'
                calculatedRectX = x - (estimatedTextContentWidth / 2) - padding;
              }
              
              // Ensure payload.stroke is defined before using it
              const boxFillColor = payload && payload.stroke ? payload.stroke : "hsl(var(--card))";


              return (
                <g>
                  <rect
                    x={calculatedRectX}
                    y={y - rectHeight / 2} // Centered vertically
                    width={rectWidth}
                    height={rectHeight}
                    rx="3"
                    fill={boxFillColor} 
                    stroke="hsl(var(--border))"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={y}
                    fill="#FFFFFF" // Solid white text color
                    textAnchor={textAnchor}
                    dominantBaseline={dominantBaseline || "central"} // Ensure vertical centering
                    className="text-[10px] font-medium" // Removed sm:text-xs for consistency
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
                fill={entry.fill} 
                fillOpacity={0.5}
                stroke={entry.fill} 
                strokeWidth={2}
              />
            ))}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

