import { forwardRef, type SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, style, id, ...rest }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {label && (
          <label
            htmlFor={selectId}
            style={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'var(--text-secondary)',
            }}
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          style={{
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            border: `1.5px solid ${error ? 'var(--expense-color)' : 'var(--border-light)'}`,
            background: 'var(--bg-input)',
            color: 'var(--text-primary)',
            fontSize: '0.9375rem',
            outline: 'none',
            cursor: 'pointer',
            transition: 'border-color var(--transition-fast)',
            ...style,
          }}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <span style={{ fontSize: '0.75rem', color: 'var(--expense-color)' }}>{error}</span>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';
