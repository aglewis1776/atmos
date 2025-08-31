import type { ReactNode } from 'react';
import { BottomNav } from './bottom-nav';

export function AppLayout({ children, header }: { children: ReactNode; header: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {header}
      <main className="flex-1 pb-24">{children}</main>
      <BottomNav />
    </div>
  );
}
