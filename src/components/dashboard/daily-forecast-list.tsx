import { Sun, Cloud, CloudRain, CloudSun } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const forecastData = [
  { day: 'Today', high: 78, low: 65, icon: <CloudSun className="w-8 h-8 text-primary" /> },
  { day: 'Tue', high: 80, low: 66, icon: <Sun className="w-8 h-8 text-yellow-500" /> },
  { day: 'Wed', high: 75, low: 62, icon: <Cloud className="w-8 h-8 text-muted-foreground" /> },
  { day: 'Thu', high: 72, low: 60, icon: <CloudRain className="w-8 h-8 text-blue-400" /> },
  { day: 'Fri', high: 77, low: 64, icon: <CloudSun className="w-8 h-8 text-primary" /> },
  { day: 'Sat', high: 82, low: 68, icon: <Sun className="w-8 h-8 text-yellow-500" /> },
];

export function DailyForecastList() {
  return (
    <ul className="space-y-4">
      {forecastData.map((item, index) => (
        <li key={item.day}>
          <div className="flex items-center justify-between">
            <span className="font-bold w-1/4">{item.day}</span>
            <div className="w-1/4 flex justify-center">{item.icon}</div>
            <div className="w-1/2 flex justify-end items-center gap-4">
              <span className="font-medium">{item.high}°</span>
              <span className="text-muted-foreground">{item.low}°</span>
            </div>
          </div>
          {index < forecastData.length - 1 && <Separator className="mt-4" />}
        </li>
      ))}
    </ul>
  );
}
