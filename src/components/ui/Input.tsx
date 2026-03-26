import { forwardRef, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, style, id, ...rest }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {label && (
          <label
            htmlFor={inputId}
            style={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'var(--text-secondary)',
            }}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          style={{
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            border: `1.5px solid ${error ? 'var(--expense-color)' : 'var(--border-light)'}`,
            background: 'var(--bg-input)',
            color: 'var(--text-primary)',
            fontSize: '0.9375rem',
            outline: 'none',
            transition: 'border-color var(--transition-fast)',
            ...style,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent)';
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error
              ? 'var(--expense-color)'
              : 'var(--border-light)';
            rest.onBlur?.(e);
          }}
          {...rest}
        />
        {error && (
          <span style={{ fontSize: '0.75rem', color: 'var(--expense-color)' }}>{error}</span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
