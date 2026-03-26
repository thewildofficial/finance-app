import type { CSSProperties, ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'income' | 'expense' | 'recurring' | 'default';
}

const VARIANT_MAP: Record<NonNullable<BadgeProps['variant']>, CSSProperties> = {
  income: { background: 'var(--income-bg)', color: 'var(--income-color)' },
  expense: { background: 'var(--expense-bg)', color: 'var(--expense-color)' },
  recurring: { background: 'var(--gold-100)', color: 'var(--gold-500)' },
  default: { background: 'var(--rose-100)', color: 'var(--rose-600)' },
};

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 10px',
        borderRadius: 'var(--radius-full)',
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        ...VARIANT_MAP[variant],
      }}
    >
      {children}
    </span>
  );
}
