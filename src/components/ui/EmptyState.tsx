import type { ReactNode } from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-2xl) var(--space-lg)',
        textAlign: 'center',
        gap: 'var(--space-md)',
      }}
    >
      <div style={{ fontSize: '3rem', color: 'var(--rose-300)' }}>{icon}</div>
      <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{title}</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '360px' }}>{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} style={{ marginTop: 'var(--space-sm)' }}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
