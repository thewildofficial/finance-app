import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type Transaction,
  type TransactionType,
} from '../../types/finance';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

const schema = yup.object({
  title: yup.string().required('Title is required'),
  amount: yup.number().positive('Must be greater than 0').required('Amount is required').typeError('Enter a valid number'),
  category: yup.string().required('Category is required'),
  type: yup.string().oneOf(['income', 'expense'] as const).required('Type is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string().default(''),
  recurring: yup.boolean().default(false),
});

type FormValues = yup.InferType<typeof schema>;

interface TransactionFormProps {
  initial?: Transaction;
  onSubmit: (tx: Transaction) => void;
  onCancel?: () => void;
}

export function TransactionForm({ initial, onSubmit, onCancel }: TransactionFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: initial?.title ?? '',
      amount: initial?.amount ?? ('' as unknown as number),
      category: initial?.category ?? '',
      type: (initial?.type ?? 'expense') as TransactionType,
      date: initial?.date ? initial.date.slice(0, 10) : format(new Date(), 'yyyy-MM-dd'),
      notes: initial?.notes ?? '',
      recurring: initial?.recurring ?? false,
    },
  });

  const txType = watch('type');
  const categories = txType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const onValid = (data: FormValues) => {
    const tx: Transaction = {
      id: initial?.id ?? uuidv4(),
      title: data.title,
      amount: data.amount,
      category: data.category,
      type: data.type as TransactionType,
      date: data.date,
      notes: data.notes ?? '',
      recurring: data.recurring ?? false,
    };
    onSubmit(tx);
  };

  return (
    <Card style={{ maxWidth: '560px' }}>
      <form
        onSubmit={handleSubmit(onValid)}
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <Select
                label="Type"
                options={[
                  { value: 'expense', label: 'Expense' },
                  { value: 'income', label: 'Income' },
                ]}
                error={errors.type?.message}
                {...field}
              />
            )}
          />
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Select
                label="Category"
                options={[
                  { value: '', label: 'Select category' },
                  ...categories.map((c) => ({ value: c, label: c })),
                ]}
                error={errors.category?.message}
                {...field}
              />
            )}
          />
        </div>

        <Input label="Title" error={errors.title?.message} {...register('title')} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
          <Input
            label="Amount (₹)"
            type="number"
            step="0.01"
            min="0"
            error={errors.amount?.message}
            {...register('amount')}
          />
          <Input label="Date" type="date" error={errors.date?.message} {...register('date')} />
        </div>

        <Input label="Notes" error={errors.notes?.message} {...register('notes')} />

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-sm)',
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
          }}
        >
          <input type="checkbox" {...register('recurring')} style={{ accentColor: 'var(--accent)' }} />
          Recurring transaction
        </label>

        <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end', marginTop: 'var(--space-sm)' }}>
          {onCancel && (
            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button type="submit" disabled={isSubmitting}>
            {initial ? 'Update' : 'Add Transaction'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
