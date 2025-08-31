import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, CloudRain, ArrowUp, ArrowDown } from 'lucide-react';
import type { CurrentWeather, ForecastDay } from "@/lib/weather";
import Image from 'next/image';

interface CurrentWeatherCardProps {
    current: CurrentWeather;
    todayForecast: ForecastDay;
}

export function CurrentWeatherCard({ current, todayForecast }: CurrentWeatherCardProps) {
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
                <p className="flex items-center"><ArrowUp className="w-4 h-4 mr-1 text-muted-foreground" /> H: {Math.round(todayForecast.day.maxtemp_f)}°</p>
                <p className="flex items-center"><ArrowDown className="w-4 h-4 mr-1 text-muted-foreground" /> L: {Math.round(todayForecast.day.mintemp_f)}°</p>
            </div>
            <p className="flex items-center justify-end"><Thermometer className="w-4 h-4 mr-2 text-muted-foreground" /> Feels like {Math.round(current.feelslike_f)}°F</p>
            <p className="flex items-center justify-end"><Droplets className="w-4 h-4 mr-2 text-muted-foreground" /> Humidity: {current.humidity}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}