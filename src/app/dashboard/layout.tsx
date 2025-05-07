import type { ReactNode } from 'react';
import { ProtectedRoute } from '@/components/auth/protected-route';
import SidebarNav from '@/components/dashboard/sidebar-nav';
import Header from '@/components/dashboard/header';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen w-full flex-col bg-muted/40 print:bg-transparent">
        <SidebarNav />
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 print:sm:pl-0">
          <Header />
          <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8 print:p-0">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
