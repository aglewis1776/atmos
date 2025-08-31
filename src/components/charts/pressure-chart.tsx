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
          minTickGap={20}
          
        />
        <YAxis
          tickFormatter={(value) => `${value.toFixed(2)}`}
          domain={['dataMin - (dataMax - dataMin) * 0.1', 'dataMax + (dataMax - dataMin) * 0.1']}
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
        <Area dataKey="pressure" type="monotone" fill="hsl(var(--primary))" fillOpacity={0} stroke="hsl(var(--primary))" stackId="a" />
        {data.length > 0 && highPressure.date && lowPressure.date && (
            <>
                <ReferenceDot x={highPressure.date.getTime()} y={highPressure.pressure} r={5} fill="hsl(var(--primary))" stroke="white" isFront={true} ifOverflow="extendDomain" />
                <ReferenceDot x={lowPressure.date.getTime()} y={lowPressure.pressure} r={5} fill="hsl(var(--accent))" stroke="white" isFront={true} ifOverflow="extendDomain" />
            </>
        )}
      </AreaChart>
    </ChartContainer>
  )
}
