import { AppLayout } from '@/components/app-layout';
import { JournalHistory } from '@/components/journal/journal-history';

const JournalHeader = () => (
    <header className="p-4 flex items-center border-b">
      <h1 className="text-xl font-bold">Symptom Journal</h1>
    </header>
  );

export default function JournalPage() {
  return (
    <AppLayout header={<JournalHeader />} >
      <div className="container mx-auto px-4 py-4">
        <JournalHistory />
      </div>
    </AppLayout>
  );
}
