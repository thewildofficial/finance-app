import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const VARIANT_STYLES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: `
    background: var(--accent);
    color: var(--text-inverse);
    border: none;
  `,
  secondary: `
    background: transparent;
    color: var(--accent);
    border: 1.5px solid var(--accent);
  `,
  ghost: `
    background: transparent;
    color: var(--text-secondary);
    border: none;
  `,
  danger: `
    background: var(--expense-color);
    color: var(--text-inverse);
    border: none;
  `,
};

const SIZE_STYLES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'padding: 6px 14px; font-size: 0.8125rem;',
  md: 'padding: 10px 20px; font-size: 0.9375rem;',
  lg: 'padding: 14px 28px; font-size: 1rem;',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  style,
  disabled,
  ...rest
}: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: 'var(--radius-md)',
    fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all var(--transition-fast)',
    opacity: disabled ? 0.5 : 1,
    whiteSpace: 'nowrap',
  };

  const cssText = VARIANT_STYLES[variant] + SIZE_STYLES[size];
  const parsedStyle = cssText.split(';').reduce(
    (acc, rule) => {
      const [key, value] = rule.split(':').map((s) => s.trim());
      if (key && value) {
        const camelKey = key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
        (acc as Record<string, string>)[camelKey] = value;
      }
      return acc;
    },
    {} as React.CSSProperties,
  );

  return (
    <button style={{ ...baseStyle, ...parsedStyle, ...style }} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
