# Together — family finances

A small private dashboard for manually tracking family income and expenses.

## Requirements

- Node.js 20.19+ (Node.js 22+ recommended)
- PostgreSQL 15+

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL connection string.
3. Run `npx prisma migrate dev --name init` to create the database tables.
4. Run `npm run dev` and open `http://localhost:3000`.

Income dates are dates received. Expense dates are billing dates. Amounts are entered as positive decimal currency values. For a credit card, put the last four digits in the expense title (for example, `Card 1589`).

The dashboard currently displays Israeli shekels; change the `currency` helper in `src/app/page.tsx` if you want a different display currency.
