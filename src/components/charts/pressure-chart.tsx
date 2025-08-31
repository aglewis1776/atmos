"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"

const chartConfig = {
  change: {
    label: "Pressure Change (inHg/hr)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function PressureChart({ data }: { data: { time: string, change: number }[] }) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={data}>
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
