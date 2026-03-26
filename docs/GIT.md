# Git Workflow & Conventions

This document describes the version control practices used in this project.

## Branch Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Stable, submission-ready code |
| `feature/<name>` | New feature development |
| `fix/<name>` | Bug fixes |

## Commit Message Format

This project follows **Conventional Commits** (`https://www.conventionalcommits.org/`):

```
<type>: <short description>

[optional body]
```

### Types

| Type | When to use |
|------|-------------|
| `feat` | A new feature or functional addition |
| `fix` | A bug fix |
| `docs` | Documentation changes (README, GIT.md, comments) |
| `style` | Visual/CSS changes that don't affect logic |
| `refactor` | Code restructuring without behavior change |
| `chore` | Tooling, config, dependency updates |

### Examples

```
feat: add transaction CRUD with react-hook-form validation
fix: correct budget percentage when monthly budget is zero
docs: add architecture section to README
style: apply rose-gold theme tokens to sidebar
chore: scaffold vite react-ts project with pnpm
```

## Planned Commit History

The project is built in logical increments, each captured as a separate commit:

1. `chore: scaffold vite react-ts with pnpm` — Project initialization, dependencies, folder structure
2. `feat: finance types and localStorage persistence` — Data model, storage utilities, types
3. `feat: FinanceContext and custom hooks` — Global state, useTransactions, useBudget, useDebounce, useCurrency
4. `feat: routing and layout shell` — React Router setup, AppShell, Sidebar, MobileNav, PageHeader
5. `feat: transactions CRUD and list with filters` — TransactionForm, TransactionCard, SearchBar, Filters, Transactions page
6. `feat: budget page` — BudgetCard, Budget page with monthly category breakdown
7. `feat: analytics charts and dashboard` — Recharts pie/line/bar, Dashboard KPIs, Analytics page
8. `feat: exchange rate API integration` — Axios service, useCurrency hook, Dashboard exchange widget
9. `style: rose-gold theme and framer-motion animations` — Design system, responsive CSS, motion
10. `docs: readme, git workflow, and project documentation` — README.md, docs/GIT.md

## Code Review Checklist

Before merging or submitting, verify:

- [ ] `pnpm build` completes with zero TypeScript errors
- [ ] All five routes (`/dashboard`, `/transactions`, `/transactions/new`, `/budget`, `/analytics`) are functional
- [ ] Empty states display correctly when no data exists
- [ ] Transactions persist across page refresh (localStorage)
- [ ] Mobile layout works (bottom nav visible, sidebar hidden)
- [ ] At least one live API call (exchange rates) succeeds with loading/error states
