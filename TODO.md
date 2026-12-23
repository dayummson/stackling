# Stackling TODO

Starter list drafted from the initial scaffold (2026-12-23). Update as work lands.

## Now: get the foundation running

- [ ] **Fix the empty packages.** `packages/db` and `packages/shared` export `./src/index.ts`, but neither has source files. Add the entry files so workspace imports resolve.
- [ ] **Set up the DB.** Add `drizzle.config.ts` and a first schema (`habits`) in `packages/db`. Add `db:generate` and `db:migrate` scripts. Confirm `bun run db:up` starts Postgres and Redis.
- [ ] **Add shared Zod schemas.** Habit create/update schemas in `packages/shared`, used by both API and web.
- [ ] **Make `/api/habits` real.** It currently returns `{ habits: [] }`. Add list, create, update, delete using `@hono/zod-validator` and the db package.
- [ ] **Get CI green.** Run `bun run lint`, `typecheck`, `test`, `build` locally. Likely issues:
  - `web` has no `typecheck` or `test` script.
  - `worker` has no visible `dev` script; check its `package.json`.
  - `web` uses ESLint while the root runs Biome; pick one.
- [ ] **Connect web to the API.** `apps/web/src/shared/api/client.ts` imports `@stackling/api`; make sure `web` lists it as a dependency. Add a Vite `/api` proxy to port 3000. Replace the Vite template in `App.tsx` with a habits list.

## Backlog

### API
- [ ] Error handling, request logging, CORS
- [ ] Auth (method TBD)
- [ ] Tests with `bun test`
- [ ] Use `LLM_API_KEY` (in `.env.example`, unused so far)

### Worker
- [ ] Producer in the API that enqueues jobs on the `reminders` queue
- [ ] Real reminder handler (currently only `console.log`)
- [ ] Retries and backoff policy
- [ ] Recurring reminder scheduling

### Web
- [ ] Feature-sliced layers: `entities`, `features`, `widgets`, `pages`
- [ ] Data fetching with TanStack Query over the typed Hono client
- [ ] Routing
- [ ] More shadcn components (only `button` so far)

### Infra and tooling
- [ ] Root and `web` `.env.example`
- [ ] Pin `latest` versions for Biome, Turbo, TypeScript
- [ ] Postgres and Redis volumes in docker-compose
- [ ] Dockerfiles or deploy target
- [ ] README with setup steps
- [ ] Decide whether `.github/modernize/` belongs in the repo

### Later
- [ ] Habit streak and stats model
- [ ] Notification channels for reminders
- [ ] Analytics
