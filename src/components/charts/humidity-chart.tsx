"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"

const chartConfig = {
  humidity: {
    label: "Humidity (%)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function HumidityChart({ data }: { data: { time: string, humidity: number }[] }) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Line dataKey="humidity" type="monotone" stroke="var(--color-humidity)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
