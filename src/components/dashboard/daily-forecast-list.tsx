import { Separator } from '@/components/ui/separator';
import type { ForecastDay } from '@/lib/weather';
import { format, isToday } from 'date-fns';
import Image from 'next/image';

interface DailyForecastListProps {
  forecastDays: ForecastDay[];
}

export function DailyForecastList({ forecastDays }: DailyForecastListProps) {

  return (
    <ul className="space-y-4">
      {forecastDays.map((item, index) => (
        <li key={item.date}>
          <div className="flex items-center justify-between">
            <span className="font-bold w-1/4">{isToday(new Date(item.date)) ? 'Today' : format(new Date(item.date), 'EEE')}</span>
            <div className="w-1/4 flex justify-center">
                <Image src={`https:${item.day.condition.icon}`} alt={item.day.condition.text} width={32} height={32} />
            </div>
            <div className="w-1/2 flex justify-end items-center gap-4">
              <span className="font-medium">{Math.round(item.day.maxtemp_f)}°</span>
              <span className="text-muted-foreground">{Math.round(item.day.mintemp_f)}°</span>
            </div>
          </div>
          {index < forecastDays.length - 1 && <Separator className="mt-4" />}
        </li>
      ))}
    </ul>
  );
}
