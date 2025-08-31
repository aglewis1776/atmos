"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"

const chartData = [
  { time: "12am", temp: 68 },
  { time: "3am", temp: 66 },
  { time: "6am", temp: 65 },
  { time: "9am", temp: 70 },
  { time: "12pm", temp: 75 },
  { time: "3pm", temp: 78 },
  { time: "6pm", temp: 76 },
  { time: "9pm", temp: 72 },
]

const chartConfig = {
  temp: {
    label: "Temperature (°F)",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function HourlyForecastChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart accessibilityLayer data={chartData}>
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
