import { NavLink, useLocation } from 'react-router-dom';
import { FiGrid, FiList, FiPlusCircle, FiTarget, FiBarChart2 } from 'react-icons/fi';
import type { ReactNode } from 'react';

interface MobileNavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

const ITEMS: MobileNavItem[] = [
  { to: '/dashboard', label: 'Home', icon: <FiGrid /> },
  { to: '/transactions', label: 'List', icon: <FiList /> },
  { to: '/transactions/new', label: 'Add', icon: <FiPlusCircle /> },
  { to: '/budget', label: 'Budget', icon: <FiTarget /> },
  { to: '/analytics', label: 'Charts', icon: <FiBarChart2 /> },
];

export function MobileNav() {
  const location = useLocation();

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'var(--bg-card)',
        borderTop: '1px solid var(--border-light)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '8px 0 env(safe-area-inset-bottom, 8px)',
        zIndex: 20,
      }}
    >
      {ITEMS.map((item) => {
        const isActive =
          item.to === '/transactions/new'
            ? location.pathname === '/transactions/new'
            : location.pathname.startsWith(item.to) && item.to !== '/transactions/new';
        return (
          <NavLink
            key={item.to}
            to={item.to}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px',
              fontSize: '0.625rem',
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              textDecoration: 'none',
              padding: '4px 8px',
            }}
          >
            <span style={{ fontSize: '1.25rem', display: 'flex' }}>{item.icon}</span>
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
}
