import Link from 'next/link';
import { Plus } from 'lucide-react';
import { AppLayout } from '@/components/app-layout';
import { LocationHeader } from '@/components/location-header';
import { PressureSensitivityCard } from '@/components/dashboard/pressure-sensitivity-card';
import { CurrentWeatherCard } from '@/components/dashboard/current-weather-card';
import { ForecastTabs } from '@/components/dashboard/forecast-tabs';
import { Button } from '@/components/ui/button';
import { getWeatherData } from '@/lib/weather';

export default async function DashboardPage({ searchParams }: { searchParams: { location?: string } }) {
  const location = searchParams.location || 'New York';
  const weatherData = await getWeatherData(location);

  return (
    <AppLayout header={<LocationHeader location={weatherData.location} />}>
      <div className="container mx-auto px-4 py-4 space-y-6">
        <PressureSensitivityCard forecast={weatherData.forecast} />
        <CurrentWeatherCard current={weatherData.current} todayForecast={weatherData.forecast.forecastday[0]} />
        <ForecastTabs forecast={weatherData.forecast} />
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
