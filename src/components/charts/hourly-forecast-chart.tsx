"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"


const chartConfig = {
  temp: {
    label: "Temperature (°F)",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function HourlyForecastChart({ data }: { data: { time: string, temp: number }[] }) {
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
          tickFormatter={(value) => `${value}°`}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Line dataKey="temp" type="monotone" stroke="var(--color-temp)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
