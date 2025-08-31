import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ChevronLeft, MapPin, Search, Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const LocationsHeader = () => (
    <header className="p-4 flex items-center border-b sticky top-0 bg-background/95 z-10">
      <Link href="/" legacyBehavior>
        <a aria-label="Back to dashboard">
          <Button variant="ghost" size="icon">
            <ChevronLeft />
          </Button>
        </a>
      </Link>
      <h1 className="text-xl font-bold ml-4">Manage Locations</h1>
    </header>
);

const savedLocations = [
    { id: 1, name: 'New York, NY', current: true },
    { id: 2, name: 'San Francisco, CA', current: false },
    { id: 3, name: 'Denver, CO', current: false },
]

export default function LocationsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <LocationsHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-4 space-y-6">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search for a city or ZIP code" className="pl-10" />
            </div>
            
            <Button variant="outline" className="w-full">
                <MapPin className="mr-2 h-4 w-4" />
                Use Current Location
            </Button>

            <Separator />
            
            <h2 className="text-lg font-semibold">Saved Locations</h2>
            <Card>
                <CardContent className="p-0">
                    <ul className="divide-y">
                        {savedLocations.map(location => (
                            <li key={location.id} className="flex items-center justify-between p-4 hover:bg-muted/50 cursor-pointer">
                                <div>
                                    <p className="font-medium">{location.name}</p>
                                    {location.current &amp;&amp; <p className="text-sm text-primary">Current location</p>}
                                </div>
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                    <Trash2 className="h-5 w-5" />
                                    <span className="sr-only">Delete {location.name}</span>
                                </Button>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
