'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ForecastDay } from "@/lib/weather";
import { format, isToday, isTomorrow } from 'date-fns';
import { generatePressureForecastSummary } from '@/ai/flows/pressure-forecast-summary';
import { useState, useEffect } from "react";

interface PressureSensitivityCardProps {
  forecast: {
    forecastday: ForecastDay[];
  }
}

function getSignificantPressureChange(forecast: { forecastday: ForecastDay[] }) {
    const hourlyData = forecast.forecastday.flatMap(day => day.hour).slice(0, 12);

    if (hourlyData.length < 2) {
        return { advice: "Not enough data for an immediate forecast." };
    }

    let maxChange = 0;
    let changePeriod = { start: hourlyData[0], end: hourlyData[0] };

    // Find the largest 3-hour pressure change in the next 12 hours
    for (let i = 0; i <= hourlyData.length - 3; i++) {
        const startPressure = hourlyData[i].pressure_in;
        const endPressure = hourlyData[i + 2].pressure_in;
        const change = endPressure - startPressure;

        if (Math.abs(change) > Math.abs(maxChange)) {
            maxChange = change;
            changePeriod = { start: hourlyData[i], end: hourlyData[i+2] };
        }
    }

    if (Math.abs(maxChange) < 0.05) { // Threshold for a "significant" change
        return { advice: "Pressure will be stable for the next few hours." };
    }
    
    const changeType = maxChange > 0 ? "rise" : "drop";
    const changeTime = new Date(changePeriod.start.time_epoch * 1000);
    
    let timePhrase;
    if (isToday(changeTime)) {
        timePhrase = `starting at ${format(changeTime, 'h a')}`;
    } else if (isTomorrow(changeTime)) {
        timePhrase = `tomorrow around ${format(changeTime, 'h a')}`;
    } else {
        timePhrase = `on ${format(changeTime, 'EEEE')}`;
    }


    const advice = `Expect a significant pressure ${changeType} ${timePhrase}. Last time, you noted that 'drinking extra water' helped.`;
    
    return { advice };
}

export function PressureSensitivityCard({ forecast }: PressureSensitivityCardProps) {
  const [forecastSummary, setForecastSummary] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getSummary() {
      setIsLoading(true);
      try {
        const hourlyPressureData = forecast.forecastday.flatMap(day => day.hour).slice(0, 24).map(h => ({
          time: new Date(h.time_epoch * 1000).toISOString(),
          pressure: h.pressure_in,
        }));
        
        const result = await generatePressureForecastSummary({
          hourlyPressureData: JSON.stringify(hourlyPressureData),
        });
        setForecastSummary(result.summary);
      } catch (error) {
        console.error("Failed to generate pressure forecast summary", error);
        setForecastSummary("Could not load detailed forecast at this time.");
      } finally {
        setIsLoading(false);
      }
    }
    getSummary();
  }, [forecast]);

  const score = 7; // Mock data
  const level = score > 7 ? "High" : score > 3 ? "Moderate" : "Low";
  
  const { advice } = getSignificantPressureChange(forecast);

  const circleColor = cn({
    "bg-risk-high": level === "High",
    "bg-risk-moderate": level === "Moderate",
    "bg-risk-low": level === "Low",
  });

  const textColor = cn({
    "text-risk-high-foreground": level === "High",
    "text-risk-moderate-foreground": level === "Moderate",
    "text-risk-low-foreground": level === "Low",
  });

  return (
    <Card>
        <CardContent className="p-4 flex items-start gap-4">
            <div className={cn("w-24 h-24 rounded-full flex flex-col items-center justify-center flex-shrink-0", circleColor)}>
                <span className={cn("text-xl font-bold", textColor)}>{level}</span>
            </div>
            <div className="space-y-2">
                <CardTitle className="text-lg font-semibold">Pressure Sensitivity</CardTitle>
                <CardDescription className="text-base text-muted-foreground">{advice}</CardDescription>
                <div>
                  <h4 className="font-semibold text-sm">24-Hour AI Forecast:</h4>
                  {isLoading ? (
                     <p className="text-muted-foreground text-sm animate-pulse">Generating forecast...</p>
                  ) : (
                    <p className="text-muted-foreground text-sm">{forecastSummary}</p>
                  )}
                </div>
            </div>
        </CardContent>
    </Card>
  );
}
