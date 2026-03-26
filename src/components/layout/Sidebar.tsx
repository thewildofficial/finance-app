import { NavLink, useLocation } from 'react-router-dom';
import { FiGrid, FiList, FiPlusCircle, FiTarget, FiBarChart2 } from 'react-icons/fi';
import type { ReactNode } from 'react';

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: <FiGrid /> },
  { to: '/transactions', label: 'Transactions', icon: <FiList /> },
  { to: '/transactions/new', label: 'Add New', icon: <FiPlusCircle /> },
  { to: '/budget', label: 'Budget', icon: <FiTarget /> },
  { to: '/analytics', label: 'Analytics', icon: <FiBarChart2 /> },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside
      style={{
        width: '240px',
        minHeight: '100vh',
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-light)',
        display: 'flex',
        flexDirection: 'column',
        padding: 'var(--space-lg) 0',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 10,
      }}
    >
      <div
        style={{
          padding: '0 var(--space-lg)',
          marginBottom: 'var(--space-xl)',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.5rem',
            color: 'var(--accent)',
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          Rosé Finance
        </h1>
        <p
          style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginTop: '2px',
          }}
        >
          Personal analytics
        </p>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.to === '/transactions/new'
              ? location.pathname === '/transactions/new'
              : location.pathname.startsWith(item.to) &&
                item.to !== '/transactions/new';
          return (
            <NavLink
              key={item.to}
              to={item.to}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-sm)',
                padding: '10px var(--space-lg)',
                fontSize: '0.9375rem',
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                background: isActive ? 'var(--accent-light)' : 'transparent',
                borderRight: isActive ? '3px solid var(--accent)' : '3px solid transparent',
                textDecoration: 'none',
                transition: 'all var(--transition-fast)',
              }}
            >
              <span style={{ fontSize: '1.125rem', display: 'flex' }}>{item.icon}</span>
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
