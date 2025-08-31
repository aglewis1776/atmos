"use client";

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PressureChart } from "@/components/charts/pressure-chart";
import { HumidityChart } from "@/components/charts/humidity-chart";
import { HourlyForecastChart } from "@/components/charts/hourly-forecast-chart";
import { DailyForecastList } from "./daily-forecast-list";
import type { ForecastDay } from "@/lib/weather";
import { symptomRiskForecast } from '@/ai/flows/symptom-risk-forecast';
import { format } from 'date-fns';

interface ForecastTabsProps {
  forecast: {
    forecastday: ForecastDay[];
  }
}

export function ForecastTabs({ forecast }: ForecastTabsProps) {
  const [pressureSummary, setPressureSummary] = useState('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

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
  
  const { highPressure, lowPressure } = hourlyPressureData.reduce((acc, curr) => {
    if (curr.pressure > acc.highPressure.pressure) {
      acc.highPressure = { time: curr.time, pressure: curr.pressure, date: curr.date };
    }
    if (curr.pressure < acc.lowPressure.pressure) {
        acc.lowPressure = { time: curr.time, pressure: curr.pressure, date: curr.date };
    }
    return acc;
  }, { 
      highPressure: { pressure: -Infinity, time: '', date: new Date(0) }, 
      lowPressure: { pressure: Infinity, time: '', date: new Date(0) } 
  });

  useEffect(() => {
    const generateSummary = async () => {
      setIsLoadingSummary(true);
      try {
        const weatherDataString = `
          Current Pressure: ${hourlyPressureData[0].pressure.toFixed(2)} inHg. 
          48-Hour Forecast: Pressure will fluctuate, reaching a high of ${highPressure.pressure.toFixed(2)} inHg and a low of ${lowPressure.pressure.toFixed(2)} inHg.
          The most significant pressure change is a drop of X inHg over Y hours.
        `;

        const result = await symptomRiskForecast({
          weatherData: weatherDataString,
          symptomJournal: "User has previously reported headaches during sharp pressure drops.",
          userFactors: {
            temperature: false,
            humidity: false,
            pressure: true,
            rateOfPressureChange: true
          }
        });
        const summary = result.riskForecast.split("Advice:")[0].replace("Risk Forecast:", "Summary:");
        setPressureSummary(summary);
      } catch (error) {
        console.error("Failed to generate pressure summary", error);
        setPressureSummary("Could not load summary at this time.");
      } finally {
        setIsLoadingSummary(false);
      }
    };

    if (hourlyPressureData.length > 0) {
      generateSummary();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [highPressure.pressure, lowPressure.pressure]);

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
            <div className="pt-4">
              <h3 className="text-lg font-semibold">What This Means</h3>
              {isLoadingSummary ? (
                <p className="text-muted-foreground animate-pulse">Generating summary...</p>
              ) : (
                <p className="text-muted-foreground">{pressureSummary}</p>
              )}
            </div>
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
