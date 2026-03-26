import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { useFinance } from '../../context/FinanceContext';
import { Skeleton } from '../ui/Skeleton';

export function AppShell() {
  const { isHydrated } = useFinance();

  if (!isHydrated) {
    return (
      <div style={{ padding: 'var(--space-2xl)', maxWidth: '600px', margin: '0 auto' }}>
        <Skeleton height="32px" width="200px" style={{ marginBottom: 'var(--space-lg)' }} />
        <Skeleton height="120px" style={{ marginBottom: 'var(--space-md)' }} />
        <Skeleton height="120px" style={{ marginBottom: 'var(--space-md)' }} />
        <Skeleton height="120px" />
      </div>
    );
  }

  return (
    <>
      {/* Desktop sidebar */}
      <div className="sidebar-wrapper">
        <Sidebar />
      </div>

      {/* Main content */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <div className="mobile-nav-wrapper">
        <MobileNav />
      </div>
    </>
  );
}
