"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"

const chartData = [
  { time: "12am", humidity: 55 },
  { time: "3am", humidity: 58 },
  { time: "6am", humidity: 62 },
  { time: "9am", humidity: 60 },
  { time: "12pm", humidity: 50 },
  { time: "3pm", humidity: 45 },
  { time: "6pm", humidity: 48 },
  { time: "9pm", humidity: 52 },
]

const chartConfig = {
  humidity: {
    label: "Humidity (%)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function HumidityChart() {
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
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Line dataKey="humidity" type="monotone" stroke="var(--color-humidity)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
