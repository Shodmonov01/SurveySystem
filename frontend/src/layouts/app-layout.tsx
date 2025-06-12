import { Sidebar } from '@/components/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';
import { PageHeader } from '@/components/header';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();
  
  const pageTitle = useMemo(() => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path === '/surveys') return 'Surveys';
    if (path.includes('/surveys/')) return 'Surveys';
    if (path === '/triggers') return 'Triggers';
    if (path === '/cases') return 'Cases';
    if (path === '/admin') return 'Admin';
    return 'Панель управления';
  }, [location.pathname]);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <PageHeader title={pageTitle} />
        <ScrollArea className="flex-1">
          <main className="relative min-h-0">{children}</main>
        </ScrollArea>
      </div>
    </div>
  );
}