import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ForecastDay } from "@/lib/weather";
import { format, isToday, isTomorrow } from 'date-fns';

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
  const score = 7; // Mock data
  const level = score > 7 ? "High" : score > 3 ? "Moderate" : "Low";
  
  const { advice } = getSignificantPressureChange(forecast);

  const cardColor = cn({
    "bg-risk-low border-risk-low": level === "Low",
    "bg-risk-moderate border-risk-moderate": level === "Moderate",
    "bg-risk-high border-risk-high": level === "High",
  });
  
  const textColor = cn({
    "text-risk-low-foreground": level === "Low",
    "text-risk-moderate-foreground": level === "Moderate",
    "text-risk-high-foreground": level === "High",
  });

  return (
    <Card className={cn("text-center", cardColor)}>
      <CardHeader>
        <CardTitle className={cn("text-lg font-semibold", textColor)}>Pressure Sensitivity Index</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-center">
          <p className={cn("text-7xl font-bold", textColor)}>{score}</p>
          <p className={cn("text-2xl font-semibold ml-2", textColor)}>/ 10</p>
        </div>
        <p className={cn("text-xl font-medium mt-2", textColor)}>{level}</p>
        <CardDescription className={cn("mt-4 text-base", textColor)}>
          {advice}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
