'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ChevronLeft, MapPin, Search, Trash2, Loader2, List } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { searchLocations, type LocationSearchOutput } from '@/ai/flows/location-search';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const LocationsHeader = () => (
    <header className="p-4 flex items-center border-b sticky top-0 bg-background/95 z-10">
      <Link href="/">
          <Button variant="ghost" size="icon" aria-label="Back to dashboard">
            <ChevronLeft />
          </Button>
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
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationSearchOutput>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<F>): void => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };
  
  const handleSearch = useCallback(
    async (searchQuery: string) => {
      if (searchQuery.length < 2) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      try {
        const searchResults = await searchLocations({ query: searchQuery });
        setResults(searchResults);
      } catch (error) {
        console.error("Failed to search for locations", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not fetch location suggestions. Please try again.",
        });
      } finally {
        setIsLoading(false);
      }
    },
    [toast]
  );
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(debounce(handleSearch, 300), [handleSearch]);

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);
  
  const handleLocationSelect = (locationName: string) => {
      // For now, just navigate to the dashboard for that location
      // In a real app, we would save this to user preferences
      router.push(`/?location=${encodeURIComponent(locationName)}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <LocationsHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-4 space-y-6">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for a city or ZIP code" 
                    className="pl-10"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {isLoading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground animate-spin" />}
            </div>

            {results.length > 0 && (
                <Card>
                    <CardContent className="p-0">
                        <ul className="divide-y">
                            {results.map(location => (
                                <li key={location.id} onClick={() => handleLocationSelect(`${location.name}, ${location.region}`)} className="flex items-center p-4 hover:bg-muted/50 cursor-pointer">
                                    <List className="h-5 w-5 mr-3 text-muted-foreground" />
                                    <div>
                                      <p className="font-medium">{location.name}</p>
                                      <p className="text-sm text-muted-foreground">{location.region}, {location.country}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            )}
            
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
                                    {location.current && <p className="text-sm text-primary">Current location</p>}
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
