# Rosé Finance — Personal Expense Analytics

A premium personal finance and expense analytics app built with React, TypeScript, and Vite. Track income and expenses, set monthly budgets, and visualize spending patterns through elegant charts — all wrapped in a distinctive rose-gold design system.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build | Vite 8, pnpm |
| Routing | React Router DOM v7 |
| Forms | react-hook-form + yup |
| Charts | Recharts |
| Animation | Framer Motion |
| HTTP | Axios |
| Dates | date-fns |
| IDs | uuid (v4) |
| UX | react-toastify, react-icons |

## Prerequisites

- **Node.js** >= 18
- **pnpm** >= 8 (install via `npm i -g pnpm` if needed)

## Getting Started

```bash
cd finance-app
pnpm install
pnpm dev
```

The app runs at `http://localhost:5173` by default.

### Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server with HMR |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_NEWS_API_KEY` | No | Optional NewsAPI key for financial news widget |

The ExchangeRate API (`api.exchangerate-api.com`) is used on its free tier and requires no key.

## Features

| PRD Feature | Route / Component | Description |
|-------------|-------------------|-------------|
| Add Transactions | `/transactions/new` — `TransactionForm` | Full form with react-hook-form + yup validation. Title, amount, category, date, type, notes, recurring flag. |
| Transaction List | `/transactions` — `TransactionsPage` | Displays all transactions with edit/delete actions. |
| Search | `SearchBar` | Debounced search across title and notes fields. |
| Filtering | `Filters` | Filter by category, type (income/expense), and date range. |
| Sorting | `Filters` sort buttons | Sort by date, amount, or category in ascending/descending order. |
| Budget Tracking | `/budget` — `BudgetCard` | Set monthly budget, view total spending, remaining balance, and percentage used with visual progress bar. |
| Analytics Dashboard | `/dashboard`, `/analytics` | KPI cards (total income, expenses, net balance, top category), pie chart (spending by category), line chart (monthly trend), bar chart (income vs expense). |
| Recurring Expenses | `TransactionCard` badge | Transactions marked as recurring get a gold-bordered highlight and "Recurring" badge. |
| Currency Exchange | Dashboard widget, `useCurrency` | Live exchange rates from ExchangeRate API with conversion utility. |

## Architecture

```
src/
├── components/
│   ├── budget/          BudgetCard
│   ├── charts/          CategoryPie, SpendingLine, IncomeExpenseBar
│   ├── layout/          AppShell, Sidebar, MobileNav, PageHeader
│   ├── transactions/    TransactionCard, TransactionForm, SearchBar, Filters
│   └── ui/              Button, Input, Select, Badge, Card, Skeleton, EmptyState
├── context/
│   └── FinanceContext   Global state: transactions[], budget, CRUD actions
├── hooks/
│   ├── useTransactions  Filtered/sorted transaction list from context
│   ├── useBudget        Monthly budget calculations (spent, remaining, %)
│   ├── useCurrency      Exchange rate fetching + currency formatting
│   └── useDebounce      Generic debounce for search optimization
├── pages/               Route-level components (Dashboard, Transactions, etc.)
├── services/
│   ├── api              Shared axios instance with error interceptor
│   └── exchangeRate     ExchangeRate API client with in-memory cache
├── types/
│   └── finance          Transaction, Budget, filter/sort types, category enums
├── utils/
│   ├── currencyFormatter  Intl.NumberFormat INR formatter
│   ├── storage            localStorage read/write helpers
│   └── transactionHelpers Filter + sort pure functions
└── styles/
    └── theme.css          CSS custom properties, typography, responsive layout
```

### State Management

All financial data flows through `FinanceContext`, which provides:

- `transactions` array and CRUD methods (`addTransaction`, `updateTransaction`, `deleteTransaction`)
- `budget` object and `setMonthlyBudget`
- Automatic persistence to `localStorage` via `useEffect` sync
- An `isHydrated` flag to prevent UI flash before data loads

Custom hooks derive computed values (filtered lists, budget stats, formatted currencies) from context state using `useMemo`.

### Design System

The app uses a **rose-gold** color palette with **Cormorant Garamond** (italic) as the display/cursive font for headings and brand moments, paired with **Plus Jakarta Sans** for body text, forms, and data. All design tokens are CSS custom properties in `theme.css`.

Key design choices:
- Cursive font used only for display (h1, h2, brand wordmark, KPI values) to maintain readability
- Rose-gold semantic colors for income (sage green), expense (dusty coral), and recurring (gold)
- Soft shadows, rounded corners, and generous whitespace for premium feel
- Responsive layout with sidebar on desktop and bottom tab bar on mobile
- Framer Motion for page transitions and staggered list animations

## Assumptions & Limitations

- All amounts are stored and displayed in INR (Indian Rupee). The exchange rate widget shows conversion rates from INR to other currencies for reference.
- Data persists in the browser's `localStorage` — no backend or database. Clearing browser data resets the app.
- The budget model is a single global monthly budget (not per-category).
- NewsAPI integration is optional and requires a separate API key due to CORS restrictions in browser environments.

## License

This is a coursework project for the SST Y1T3 React module.
