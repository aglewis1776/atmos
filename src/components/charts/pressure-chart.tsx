"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"

const chartData = [
  { time: "12am", change: 0.01 },
  { time: "3am", change: 0.02 },
  { time: "6am", change: 0.01 },
  { time: "9am", change: 0.00 },
  { time: "12pm", change: -0.01 },
  { time: "3pm", change: -0.03 },
  { time: "6pm", change: -0.04 },
  { time: "9pm", change: -0.02 },
]

const chartConfig = {
  change: {
    label: "Pressure Change (inHg/hr)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function PressureChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(value) => `${value.toFixed(2)}`}
          domain={[-0.05, 0.05]}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="change" fill="var(--color-change)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
