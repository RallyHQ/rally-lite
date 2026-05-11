# Rally Lite

Rally Lite is the starter repo for Rally's **Product Engineer take-home assessment**. It's a mini slice of Rally — a Studies page you'll build out using AI coding tools of your choice.

The brief, rubric, deliverables, and review-call structure live in the assessment doc you were sent. **Read that first.** This README only covers getting the app running.

## Required software

- **Node 22+** (use `nvm use` to pick up `.nvmrc`)
- **Docker** — used to run Postgres locally. ([install guide](https://docs.docker.com/get-docker/))
- An IDE / editor of your choice.

## Setup

```bash
nvm use
npm install
cp .env.example .env
npm run db:up         # docker compose + prisma migrate deploy (waits on pg_isready)
npm run prisma:seed   # 4 users + 1000 studies
npm run dev           # http://localhost:3000
```

You should now see Rally Lite at <http://localhost:3000> with the placeholder Studies scaffolding rendered.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Next dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run type-check` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run db:up` / `npm run db:down` | Bring Postgres up / down |
| `npm run prisma:seed` | Seed users + studies |
| `npm run prisma:reset` | Drop + re-migrate + re-seed |
| `npm run prisma:gen` | Regenerate Prisma client |

## Troubleshooting

- **Port 4321 already in use** — another Postgres is running there. Either stop it, or change the port mapping in `docker-compose.yml` and update `DATABASE_URL` in `.env` to match.
- **`npm run db:up` looks stuck** — the `--wait` flag is blocking on the Postgres healthcheck. Give it ~10s. If it times out, run `docker compose logs postgres` to see what's going on.
- **`public.User` does not exist** when seeding — your DB hasn't been migrated yet, usually because of a stale Postgres volume. Run `npm run db:down && npm run db:up && npm run prisma:seed` for a clean slate.
- **Prisma client out of date** — run `npm run prisma:gen`.

## Where things live

```
src/
  app/                  # App Router — pages + route handlers
    page.tsx            # Studies page (start here)
    layout.tsx          # Root layout
    api/                # Route handlers
  components/           # Reusable React components
  lib/                  # Pure helpers (prisma client, classNames, ...)
  styles/globals.css    # Tailwind entrypoint
prisma/
  schema.prisma         # User + Study models
  seed.ts               # Demo data
docs/decisions/         # ADRs (your Part 3 lands here)
AGENTS.md               # Open this if you're using an AI coding agent
```

That's all. Start with `src/app/page.tsx`.
