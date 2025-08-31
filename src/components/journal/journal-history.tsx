
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Star, Sun, Cloud, CloudRain } from 'lucide-react';

const mockHistory = [
  { date: 'May 23, 2024', weather: 'Sunny, 75°F', pressure: '30.1 inHg (Stable)', symptoms: { 'Headache': 3, 'Fatigue': 2 }, notes: "Took a walk, felt better.", icon: <Sun className="w-5 h-5 text-yellow-500" /> },
  { date: 'May 22, 2024', weather: 'Cloudy, 68°F', pressure: '29.8 inHg (Falling)', symptoms: { 'Joint Pain': 4, 'Headache': 4, 'Brain Fog': 3 }, notes: "Drinking extra water helped with the headache.", icon: <Cloud className="w-5 h-5 text-muted-foreground" /> },
  { date: 'May 21, 2024', weather: 'Rainy, 65°F', pressure: '29.9 inHg (Rising)', symptoms: { 'Nausea': 2 }, notes: "", icon: <CloudRain className="w-5 h-5 text-blue-400" /> },
];

export function JournalHistory() {
  if (!mockHistory || mockHistory.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">You haven't logged any journal entries yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {mockHistory.map(entry => (
        <Card key={entry.date}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>{entry.date}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">{entry.icon} {entry.weather} &bull; {entry.pressure}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="font-semibold mb-2">Symptoms Logged:</p>
            <ul className="space-y-1">
              {Object.entries(entry.symptoms).map(([symptom, rating]) => (
                <li key={symptom} className="flex justify-between items-center">
                  <span>{symptom}</span>
                  <div className="flex items-center">
                    {[...Array(rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-accent fill-accent" />)}
                    {[...Array(5 - rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-muted-foreground/30" />)}
                  </div>
                </li>
              ))}
            </ul>
            {entry.notes && (
                <div className="mt-4 pt-4 border-t">
                    <p className="font-semibold mb-1">Notes:</p>
                    <p className="text-sm text-muted-foreground italic">"{entry.notes}"</p>
                </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
