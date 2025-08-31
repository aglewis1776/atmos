import Link from 'next/link';
import { Plus } from 'lucide-react';
import { AppLayout } from '@/components/app-layout';
import { LocationHeader } from '@/components/location-header';
import { PressureSensitivityCard } from '@/components/dashboard/pressure-sensitivity-card';
import { CurrentWeatherCard } from '@/components/dashboard/current-weather-card';
import { ForecastTabs } from '@/components/dashboard/forecast-tabs';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  return (
    <AppLayout header={<LocationHeader />}>
      <div className="container mx-auto px-4 py-4 space-y-6">
        <PressureSensitivityCard />
        <CurrentWeatherCard />
        <ForecastTabs />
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
