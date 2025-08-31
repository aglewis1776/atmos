import Link from 'next/link';
import { MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function LocationHeader() {
  return (
    <header className="p-4 border-b">
      <Link href="/locations" className="flex items-center justify-center">
        <Button variant="ghost" className="text-xl font-bold text-foreground">
          <MapPin className="w-5 h-5 mr-2" />
          New York, NY
          <ChevronDown className="w-5 h-5 ml-2" />
        </Button>
      </Link>
    </header>
  );
}
