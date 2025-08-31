import Link from 'next/link';
import { Plus } from 'lucide-react';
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
import { DailyForecastList } from '@/components/dashboard/daily-forecast-list';
import { format } from 'date-fns';

export default async function DashboardPage({ searchParams }: { searchParams: { location?: string } }) {
  const location = searchParams.location || 'New York';
  const weatherData = await getWeatherData(location);

  const hourlyData = weatherData.forecast.forecastday.flatMap(day => day.hour).slice(0, 48);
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

        <Card>
          <CardHeader><CardTitle>10-Day Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <DailyForecastList forecastDays={weatherData.forecast.forecastday} />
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
