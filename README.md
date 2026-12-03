# Qred dashboard demo

A responsive React and Express demo backed by PostgreSQL. All data is fictional;
card activation changes only the local demo database. This app has no login or
authorization and must not be exposed publicly or used with real financial data.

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

Open http://localhost:5173. Vite proxies `/api` to the backend on port 3000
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

Visit http://localhost:3000/api/docs/ for Swagger UI, or `/api/openapi.json`
for the generated OpenAPI document. The document is generated from `@openapi`
comments in the backend route files; keep those comments updated when changing
the API.

Company endpoints are organized into routes, controllers, and services under
`apps/backend/src`. Routes map URLs, controllers handle HTTP requests and
validation, services coordinate operations, and the repository accesses PostgreSQL.
Expected HTTP errors use `ApiError`; its message is sent to clients and must be
safe to expose. Unexpected errors are logged and returned as a generic 500
response. Database connection and query waits are limited to five seconds.
