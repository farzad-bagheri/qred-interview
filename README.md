# Qred dashboard demo

A responsive React and Express demo backed by PostgreSQL, only for Qred interview and has no security or authentication features :)

## Requirements

- Node.js 22.22.2+, 24.15+, or 26+
- pnpm 11
- Docker with Docker Compose

## Getting started

1. Copy `.env.example` to `.env` in the workspace root and replace the example
   password with a local development password.
2. Run:

   ```sh
   pnpm install
   docker compose up -d --wait
   pnpm dev
   ```

Open http://localhost:5173. Vite proxies `/api` to the backend on port 12434
(or the configured `PORT`). The API listens only on localhost.
PostgreSQL is available locally on port 5433. Seed data is loaded automatically
when the database volume is first created and persists across restarts. Changing
PostgreSQL credentials after initialization requires updating the database
credentials as well, or explicitly recreating the development volume (which
deletes all demo data).

The backend validates environment settings in `apps/backend/src/env.ts`.
`PORT`, `DB_HOST`, and `DB_PORT` are optional; their defaults are 3000,
127.0.0.1, and 5433. `DB_USER`, `DB_NAME`, and `DB_PASSWORD` are required and
shared with Compose via the root `.env` file. If upgrading an existing `.env`,
rename `POSTGRES_USER`, `POSTGRES_DB`, and `POSTGRES_PASSWORD` to `DB_USER`,
`DB_NAME`, and `DB_PASSWORD` respectively, keeping their existing values.

## Commands

```sh
pnpm build       # Build both applications
pnpm test        # Run unit tests
pnpm lint        # Lint the workspace
pnpm typecheck   # Check TypeScript types
docker compose down  # Stop PostgreSQL; keep data
```

The API provides `GET /api/companies`, `GET /api/companies/:id/dashboard`, and
`POST /api/companies/:id/card/activate`. `/api/health` checks that the API is
running; `/api/ready` returns 503 when PostgreSQL is unavailable. After building, run
`pnpm --filter @workspace/backend start` to start the compiled API. The Vite
proxy is for development only; production deployments need to route `/api` to
the backend separately.

Visit http://localhost:12434/api/docs/ for Swagger UI, or `/api/openapi.json`
for the generated OpenAPI document. The document is generated from `@openapi`
comments in the backend route files; keep those comments updated when changing
the API.

Company endpoints are organized into routes, controllers, and services under
`apps/backend/src`. Routes map URLs, controllers handle HTTP requests and
validation, services coordinate operations, and the repository accesses PostgreSQL.
Expected HTTP errors use `ApiError`; its message is sent to clients and must be
safe to expose. Unexpected errors are logged and returned as a generic 500
response. Database connection and query waits are limited to five seconds.

## Design rationale

- **Data model.** The demo stores one card and one invoice summary per company.
  Transaction history lives in a separate table with a foreign key to the
  company, so adding a transaction does not duplicate company or card details.
  Money is stored and returned as integer to avoid floating-point rounding;
  the UI formats it as SEK. The API returns only the card's last four digits.
- **Response shape.** The company picker fetches only IDs and names. The
  selected company's dashboard returns the invoice, card, spending summary and
  transactions in one response, so the screen can render without separate
  requests for each section. Transactions are sorted by date and ID for a
  consistent newest-first order. Returning the full history keeps the small
  demo simple and lets the UI expand the list without another request.
- **API structure.** Card activation is a separate write from the dashboard
  read. It sets an explicit active state rather than toggling it, so repeating
  the request leaves the card active. The repository boundary also lets API
  tests replace PostgreSQL with a test double.

## What I'd explore next

- **Larger histories.** Return a small transaction preview with the dashboard
  and add a cursor-paginated history endpoint ordered by date and ID. Check
  query plans with realistic data and add a matching index on
  `(company_id, transaction_date DESC, id DESC)`.
- **Production boundaries.** Require authentication and check company
  membership and permissions on every read and write. Split cards and
  invoices into their own tables if multiple cards or invoice history are
  needed, and audit card-state changes.
- **Database verification.** Add a PostgreSQL-backed CI smoke test that
  initializes the schema from an empty database, loads a dashboard, and checks
  that activating a demo card persists after a fresh read.
- **Observability.** Add logging and metrics to track API usage, errors, and performance. 
  Consider integrating with a monitoring system to detect anomalies and ensure the demo
  behaves as expected under different scenarios.
