import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Droplets, Thermometer, CloudRain } from 'lucide-react';

export function CurrentWeatherCard() {
  const weather = {
    temp: 72,
    feels_like: 75,
    humidity: 60,
    precipitation: 20,
    description: "Partly Cloudy",
    icon: <Cloud className="w-16 h-16 text-primary" />,
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Weather</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {weather.icon}
            <div className="ml-4">
              <p className="text-5xl font-bold">{weather.temp}°F</p>
              <p className="text-muted-foreground">{weather.description}</p>
            </div>
          </div>
          <div className="text-right space-y-2 text-sm md:text-base">
            <p className="flex items-center justify-end"><Thermometer className="w-4 h-4 mr-2 text-muted-foreground" /> Feels like {weather.feels_like}°F</p>
            <p className="flex items-center justify-end"><Droplets className="w-4 h-4 mr-2 text-muted-foreground" /> Humidity: {weather.humidity}%</p>
            <p className="flex items-center justify-end"><CloudRain className="w-4 h-4 mr-2 text-muted-foreground" /> Precip: {weather.precipitation}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
