import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, Wind, ArrowUp, ArrowDown, TrendingUp, TrendingDown } from 'lucide-react';
import type { CurrentWeather, ForecastDay } from "@/lib/weather";
import Image from 'next/image';
import { cn } from "@/lib/utils";

interface CurrentWeatherCardProps {
    current: CurrentWeather;
    todayForecast: ForecastDay;
}

export function CurrentWeatherCard({ current, todayForecast }: CurrentWeatherCardProps) {
  const hourlyPressures = todayForecast.hour.map(h => h.pressure_in);
  const highPressure = Math.max(...hourlyPressures);
  const lowPressure = Math.min(...hourlyPressures);

  let maxPressureChange = 0;
  for (let i = 1; i < todayForecast.hour.length; i++) {
    const change = todayForecast.hour[i].pressure_in - todayForecast.hour[i-1].pressure_in;
    if (Math.abs(change) > Math.abs(maxPressureChange)) {
      maxPressureChange = change;
    }
  }

  const pressureTrendIcon = maxPressureChange > 0.01 ? <TrendingUp className="w-4 h-4 mr-1 text-blue-500" /> : maxPressureChange < -0.01 ? <TrendingDown className="w-4 h-4 mr-1 text-red-500" /> : null;
  const pressureTrendText = maxPressureChange > 0.01 ? `Rising` : maxPressureChange < -0.01 ? `Falling` : `Stable`;
  
  const now = new Date();
  const remainingHours = todayForecast.hour.filter(h => new Date(h.time_epoch * 1000) > now);
  
  const highTemp = remainingHours.length > 0 
    ? Math.round(Math.max(...remainingHours.map(h => h.temp_f), current.temp_f))
    : Math.round(todayForecast.day.maxtemp_f);
    
  const lowTemp = remainingHours.length > 0
    ? Math.round(Math.min(...remainingHours.map(h => h.temp_f), current.temp_f))
    : Math.round(todayForecast.day.mintemp_f);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Weather</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Image src={`https:${current.condition.icon}`} alt={current.condition.text} width={64} height={64} />
            <div className="ml-4">
              <p className="text-5xl font-bold">{Math.round(current.temp_f)}°F</p>
              <p className="text-muted-foreground">{current.condition.text}</p>
            </div>
          </div>
          <div className="text-right space-y-2 text-sm md:text-base">
            <div className="flex items-center justify-end gap-4">
                <p className="flex items-center"><ArrowUp className="w-4 h-4 mr-1 text-muted-foreground" /> H: {highTemp}°</p>
                <p className="flex items-center"><ArrowDown className="w-4 h-4 mr-1 text-muted-foreground" /> L: {lowTemp}°</p>
            </div>
            <p className="flex items-center justify-end"><Thermometer className="w-4 h-4 mr-2 text-muted-foreground" /> Feels like {Math.round(current.feelslike_f)}°F</p>
            <p className="flex items-center justify-end"><Droplets className="w-4 h-4 mr-2 text-muted-foreground" /> Humidity: {current.humidity}%</p>
            <p className="flex items-center justify-end"><Wind className="w-4 h-4 mr-2 text-muted-foreground" /> Pressure: {current.pressure_in} inHg</p>
          </div>
        </div>
        <div className="flex justify-between items-center text-sm mt-4 gap-4 border-t pt-4">
            <div className="flex items-center gap-4">
                <p className="flex items-center"><ArrowUp className="w-4 h-4 mr-1 text-muted-foreground" /> H: {highPressure.toFixed(2)} inHg</p>
                <p className="flex items-center"><ArrowDown className="w-4 h-4 mr-1 text-muted-foreground" /> L: {lowPressure.toFixed(2)} inHg</p>
            </div>
             {pressureTrendIcon && 
                <div className={cn("flex items-center font-semibold", maxPressureChange > 0 ? 'text-blue-500' : 'text-red-500')}>
                    {pressureTrendIcon}
                    {pressureTrendText} ({maxPressureChange.toFixed(2)} inHg/hr)
                </div>
            }
        </div>
      </CardContent>
    </Card>
  );
}
