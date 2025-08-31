import { JournalEntryForm } from '@/components/journal/journal-entry-form';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NewJournalHeader = () => (
  <header className="p-4 flex items-center border-b sticky top-0 bg-background/95 z-10">
    <Link href="/journal" legacyBehavior>
        <a aria-label="Back to journal">
            <Button variant="ghost" size="icon">
                <ChevronLeft />
            </Button>
        </a>
    </Link>
    <h1 className="text-xl font-bold ml-4">New Journal Entry</h1>
  </header>
);

export default function NewJournalEntryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <NewJournalHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-4">
          <JournalEntryForm />
        </div>
      </main>
    </div>
  );
}
