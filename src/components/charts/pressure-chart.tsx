"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ReferenceDot } from "recharts"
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
    highPressure: PressurePoint;
    lowPressure: PressurePoint;
}

export function PressureChart({ data, highPressure, lowPressure }: PressureChartProps) {
    const gradientId = "pressure-gradient";

    const formatLabel = (value: Date) => {
        if(!value) return "";
        const hour = value.getHours();
        if (hour === 0) return format(value, "MMM d");
        if (hour === 12) return "12 PM";
        return format(value, "ha");
    };


  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <AreaChart
        accessibilityLayer
        data={data}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatLabel}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          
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
                    return "";
                }}
            />
        }
        />
        <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.2}/>
            </linearGradient>
        </defs>
        <Area dataKey="pressure" type="monotone" fill={`url(#${gradientId})`} stroke="var(--color-pressure)" stackId="a" />
        {data.length > 0 && (
            <>
                <ReferenceDot x={highPressure.date} y={highPressure.pressure} r={5} fill="hsl(var(--primary))" stroke="white" isFront={true} />
                <ReferenceDot x={lowPressure.date} y={lowPressure.pressure} r={5} fill="hsl(var(--accent))" stroke="white" isFront={true}/>
            </>
        )}
      </AreaChart>
    </ChartContainer>
  )
}
