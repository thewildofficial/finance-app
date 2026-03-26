import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../utils/currencyFormatter';
import { useBudget } from '../../hooks/useBudget';
import { FiTarget, FiEdit2 } from 'react-icons/fi';

export function BudgetCard() {
  const { monthlyBudget, totalSpending, remaining, percentUsed, isOverBudget, setMonthlyBudget } =
    useBudget();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(monthlyBudget));

  const barColor = isOverBudget
    ? 'var(--expense-color)'
    : percentUsed > 75
      ? 'var(--gold-400)'
      : 'var(--income-color)';

  const handleSave = () => {
    const parsed = parseFloat(draft);
    if (!isNaN(parsed) && parsed >= 0) {
      setMonthlyBudget(parsed);
      setEditing(false);
    }
  };

  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <FiTarget size={20} color="var(--accent)" />
          <h3 style={{ margin: 0 }}>Monthly Budget</h3>
        </div>
        <button
          onClick={() => {
            setDraft(String(monthlyBudget));
            setEditing(!editing);
          }}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            display: 'flex',
            padding: '4px',
          }}
        >
          <FiEdit2 size={16} />
        </button>
      </div>

      {editing ? (
        <div style={{ display: 'flex', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
          <input
            type="number"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1.5px solid var(--accent)',
              background: 'var(--bg-input)',
              fontSize: '1rem',
              fontWeight: 600,
              outline: 'none',
            }}
            autoFocus
          />
          <Button size="sm" onClick={handleSave}>Save</Button>
        </div>
      ) : (
        <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--accent)', marginBottom: 'var(--space-md)' }}>
          {monthlyBudget > 0 ? formatCurrency(monthlyBudget) : 'Not set'}
        </div>
      )}

      {monthlyBudget > 0 && (
        <>
          {/* Progress bar */}
          <div
            style={{
              width: '100%',
              height: '8px',
              background: 'var(--rose-100)',
              borderRadius: 'var(--radius-full)',
              overflow: 'hidden',
              marginBottom: 'var(--space-md)',
            }}
          >
            <div
              style={{
                width: `${Math.min(percentUsed, 100)}%`,
                height: '100%',
                background: barColor,
                borderRadius: 'var(--radius-full)',
                transition: 'width var(--transition-base)',
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-sm)', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Spent</div>
              <div style={{ fontWeight: 600, color: 'var(--expense-color)' }}>
                {formatCurrency(totalSpending)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Remaining</div>
              <div style={{ fontWeight: 600, color: isOverBudget ? 'var(--expense-color)' : 'var(--income-color)' }}>
                {formatCurrency(Math.abs(remaining))}
                {isOverBudget && ' over'}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Used</div>
              <div style={{ fontWeight: 600, color: barColor }}>
                {percentUsed}%
              </div>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}
