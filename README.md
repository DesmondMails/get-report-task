# Wallet App

A mobile-only wallet app built with React + TypeScript as a test task.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — bundler
- **React Router v6** — client-side routing (two screens)
- **SCSS Modules** — scoped component styles with a shared design token file
- **FontAwesome** — icons

## Screens

| Route | Screen |
|---|---|
| `/` | TransactionsListPage — balance summary + latest 10 transactions |
| `/transaction/:id` | TransactionDetailPage — full details for a selected transaction |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.  
The app is optimised for mobile widths; on desktop it renders centred in a phone-frame container.

## Project Structure

```
src/
  app/
    router/           # AppRouter (React Router v6)
  pages/
    TransactionsListPage/
    TransactionDetailPage/
  components/
    ui/
      IconBadge/      # coloured icon badge (deterministic colour from id)
    balance/
      BalanceSummaryCard/
      PaymentDueCard/
      DailyPointsCard/
    transactions/
      TransactionRow/
      LatestTransactionsSection/
  features/
    transactions/
      model/          # types.ts, mappers.ts
      lib/            # formatDate.ts, formatAmount.ts
    points/
      lib/            # calculateDailyPoints.ts, formatPoints.ts
    balance/
      lib/            # getCardBalance.ts
  shared/
    lib/              # cn.ts (classname helper)
    constants/        # iconMap.ts (FontAwesome icon + colour helpers)
  data/
    transactions.json # mock data source
  styles/
    _variables.scss   # design tokens
    global.scss       # CSS reset + global rules
```

## Key Design Decisions

- **No state library** — all data is derived from the JSON import at module load time; component state is not needed.
- **Deterministic randomness** — card balance is seeded from today's date so the UI is stable across hot-reloads. Icon badge colours are seeded from the transaction `id`.
- **Business logic in `features/`** — components are purely presentational; formatting, calculations, and data access are separate pure functions that are easy to unit-test.
- **CSS Modules + SCSS** — per-component scoped styles, shared variables imported explicitly via `@use`.
