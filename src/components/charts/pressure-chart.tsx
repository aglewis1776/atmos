"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { format } from "date-fns"

const chartConfig = {
  pressure: {
    label: "Pressure (inHg)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

interface PressurePoint {
    time: string;
    pressure: number;
    date: Date;
}
interface PressureChartProps {
    data: PressurePoint[];
}

export function PressureChart({ data }: PressureChartProps) {

  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <LineChart
        accessibilityLayer
        data={data}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          minTickGap={20}
        />
        <YAxis
          tickFormatter={(value) => `${value.toFixed(2)}`}
          domain={['dataMin - 0.05', 'dataMax + 0.05']}
        />
        <Tooltip
          cursor={true}
          content={
            <ChartTooltipContent
                formatter={(value, name) => (
                    <>
                    <div className="font-medium">{name === 'pressure' ? `${(value as number).toFixed(2)} inHg` : value}</div>
                    </>
                )}
                labelFormatter={(label, payload) => {
                    if (payload && payload.length > 0 && payload[0].payload.date) {
                        return format(payload[0].payload.date, "EEE, h:mm a");
                    }
                    return label;
                }}
            />
        }
        />
        <Line dataKey="pressure" type="monotone" stroke="var(--color-pressure)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
