

import Link from 'next/link';
import { Plus, AlertTriangle } from 'lucide-react';
import { AppLayout } from '@/components/app-layout';
import { LocationHeader } from '@/components/location-header';
import { PressureSensitivityCard } from '@/components/dashboard/pressure-sensitivity-card';
import { CurrentWeatherCard } from '@/components/dashboard/current-weather-card';
import { Button } from '@/components/ui/button';
import { getWeatherData } from '@/lib/weather';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PressureChart } from '@/components/charts/pressure-chart';
import { HumidityChart } from '@/components/charts/humidity-chart';
import { HourlyForecastChart } from '@/components/charts/hourly-forecast-chart';
import { format } from 'date-fns';


export default async function DashboardPage({ searchParams }: { searchParams: { location?: string } }) {
  const location = searchParams.location || 'New York';
  let weatherData;
  let error: string | null = null;
  try {
    weatherData = await getWeatherData(location);
  } catch (e: any) {
    error = e.message;
  }

  if (error || !weatherData) {
    return (
        <AppLayout header={<LocationHeader location={{name: "Error", region: "Could not load data"}} />}>
            <div className="container mx-auto px-4 py-4 space-y-6">
                <Card className="bg-destructive/10 border-destructive/20 text-destructive-foreground">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><AlertTriangle /> Data Loading Error</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="font-semibold">We couldn't fetch the latest weather information.</p>
                        <p className="text-sm mt-2">{error}</p>
                        <p className="text-xs mt-4">This can happen if the API key is missing or invalid. Please ensure your `WEATHER_API_KEY` is set correctly in your environment variables.</p>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
  }

  const hourlyData = weatherData.forecast.forecastday.flatMap(day => day.hour).slice(0, 48);
  
  const formatTime = (date: Date) => {
    const hour = date.getHours();
    if (hour === 0) return format(date, "MMM d");
    if (hour === 12) return "12 PM";
    return format(date, "ha");
  }

  const hourlyTempData = hourlyData.map(h => {
    const date = new Date(h.time_epoch * 1000);
    return { time: formatTime(date), temp: h.temp_f };
  });

  const hourlyHumidityData = hourlyData.map(h => {
    const date = new Date(h.time_epoch * 1000);
    return { time: formatTime(date), humidity: h.humidity };
  });
  
  const hourlyPressureData = hourlyData.map(h => {
    const date = new Date(h.time_epoch * 1000);
    return { 
      time: formatTime(date),
      date: date,
      pressure: h.pressure_in 
    };
  });

  return (
    <AppLayout header={<LocationHeader location={weatherData.location} />}>
      <div className="container mx-auto px-4 py-4 space-y-6">
        <PressureSensitivityCard forecast={weatherData.forecast} />
        <CurrentWeatherCard current={weatherData.current} todayForecast={weatherData.forecast.forecastday[0]} />
        
        <Card>
          <CardHeader>
            <CardTitle>48-Hour Pressure Forecast</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <PressureChart data={hourlyPressureData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>48-Hour Temperature Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <HourlyForecastChart data={hourlyTempData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>48-Hour Humidity Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <HumidityChart data={hourlyHumidityData} />
          </CardContent>
        </Card>
        
      </div>
      <Link href="/journal/new" className="fixed bottom-24 right-4 md:right-6 z-40">
        <Button size="icon" className="w-16 h-16 rounded-full shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground">
          <Plus className="w-8 h-8" />
          <span className="sr-only">New Journal Entry</span>
        </Button>
      </Link>
    </AppLayout>
  );
}
