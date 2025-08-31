
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PressureChart } from "@/components/charts/pressure-chart";
import { HumidityChart } from "@/components/charts/humidity-chart";
import { HourlyForecastChart } from "@/components/charts/hourly-forecast-chart";
import { DailyForecastList } from "./daily-forecast-list";
import type { ForecastDay } from "@/lib/weather";
import { format } from 'date-fns';

interface ForecastTabsProps {
  forecast: {
    forecastday: ForecastDay[];
  }
}

export function ForecastTabs({ forecast }: ForecastTabsProps) {

  const hourlyData = forecast.forecastday.flatMap(day => day.hour).slice(0, 48);

  const hourlyTempData = hourlyData.map(h => ({ time: new Date(h.time_epoch * 1000).toLocaleTimeString([], { hour: 'numeric' }), temp: h.temp_f }));
  const hourlyHumidityData = hourlyData.map(h => ({ time: new Date(h.time_epoch * 1000).toLocaleTimeString([], { hour: 'numeric' }), humidity: h.humidity }));
  
  const hourlyPressureData = hourlyData.map(h => {
    const date = new Date(h.time_epoch * 1000);
    const hour = date.getHours();
    let timeLabel;
    if (hour === 0) timeLabel = format(date, "MMM d");
    else if (hour === 12) timeLabel = "12 PM";
    else timeLabel = format(date, "ha");

    return { 
      time: timeLabel, 
      date: date,
      pressure: h.pressure_in 
    };
  });

  return (
    <Tabs defaultValue="pressure" className="w-full">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
        <TabsTrigger value="pressure">Pressure</TabsTrigger>
        <TabsTrigger value="humidity">Humidity</TabsTrigger>
        <TabsTrigger value="hourly">Hourly</TabsTrigger>
        <TabsTrigger value="daily">10-Day</TabsTrigger>
      </TabsList>
      <TabsContent value="pressure">
        <Card>
          <CardHeader>
            <CardTitle>48-Hour Pressure Forecast</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <PressureChart data={hourlyPressureData} />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="humidity">
        <Card>
          <CardHeader><CardTitle>48-Hour Humidity Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <HumidityChart data={hourlyHumidityData} />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="hourly">
        <Card>
          <CardHeader><CardTitle>48-Hour Temperature Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <HourlyForecastChart data={hourlyTempData} />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="daily">
        <Card>
          <CardHeader><CardTitle>10-Day Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <DailyForecastList forecastDays={forecast.forecastday} />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
