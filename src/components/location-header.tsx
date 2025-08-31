import Link from 'next/link';
import { MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LocationHeaderProps {
    location: {
        name: string;
        region: string;
    }
}

export function LocationHeader({ location }: LocationHeaderProps) {
  return (
    <header className="p-4 border-b">
      <Link href="/locations" className="flex items-center justify-center">
        <Button variant="ghost" className="text-xl font-bold text-foreground">
          <MapPin className="w-5 h-5 mr-2" />
          {location.name}, {location.region}
          <ChevronDown className="w-5 h-5 ml-2" />
        </Button>
      </Link>
    </header>
  );
}
