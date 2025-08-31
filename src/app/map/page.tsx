import { AppLayout } from '@/components/app-layout';
import { PressureFrontsMap } from '@/components/map/pressure-fronts-map';

const MapHeader = () => (
    <header className="p-4 flex items-center border-b">
      <h1 className="text-xl font-bold">Pressure &amp; Fronts Map</h1>
    </header>
  );

export default function MapPage() {
  return (
    <AppLayout header={<MapHeader />} >
      <div className="h-full w-full absolute inset-0 pt-20 pb-20">
        <PressureFrontsMap />
      </div>
    </AppLayout>
  );
}
