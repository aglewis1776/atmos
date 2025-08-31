import { AppLayout } from '@/components/app-layout';
import { SettingsOptions } from '@/components/settings/settings-options';

const SettingsHeader = () => (
  <header className="p-4 flex items-center border-b">
    <h1 className="text-xl font-bold">Settings</h1>
  </header>
);

export default function SettingsPage() {
  return (
    <AppLayout header={<SettingsHeader />} >
      <div className="container mx-auto px-4 py-4">
        <SettingsOptions />
      </div>
    </AppLayout>
  );
}
