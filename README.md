# Alterera

Monorepo for Alterera Networks: the public website, the platform API and every internal product built on it.

## Layout

```
apps/
  web/     alterera.net          Next.js 16 · Sanity CMS · Cloudflare R2 media
  api/     api.alterera.net      NestJS · Prisma · PostgreSQL · Redis/BullMQ
packages/  shared code (design system, API client, types) as it is extracted
```

Planned apps, each a Next.js frontend on its own subdomain that talks only to `apps/api`:
`shop` (shop.alterera.net), `crm`, `whatsapp`, `finance`, `invoice`.

**Rules of the road**
- One backend. Every product's data and business logic lives in `apps/api`, one module per product (`/api/v1/crm/...`). Frontends never connect to the database.
- One database, one Prisma schema in `apps/api/prisma`.
- Shared UI moves to `packages/ui` when a second frontend needs it (start with `Icon3D`, `CtaLink`, `SectionHeader`, `Field` and the design tokens from `apps/web`).
- A typed API client in `packages/api-client`, generated from the API's OpenAPI spec, is the only way frontends call the API.

## Getting started

Requires Node 22 (`.nvmrc`) and pnpm 10 (`corepack enable pnpm`).

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local   # fill in
cp apps/api/.env.example apps/api/.env         # fill in
docker compose -f apps/api/docker/docker-compose.yml up -d   # local Postgres + Redis

pnpm dev:web      # http://localhost:3000
pnpm dev:api
pnpm build        # everything, cached by Turborepo
pnpm lint && pnpm typecheck && pnpm test
```

Run a script in one app: `pnpm --filter @alterera/api prisma:migrate`.
Add a dependency to one app: `pnpm --filter @alterera/web add <pkg>`.

## Deployment

| App | Where | How |
|---|---|---|
| web | Vercel | Project root directory `apps/web`. Vercel skips the build when nothing under `apps/web` or its dependencies changed (`apps/web/vercel.json`). |
| api | VPS (PM2 + nginx) | `.github/workflows/api.yml`: tests on every push to `main` touching `apps/api/**`, then SSH deploy running `apps/api/deploy/scripts/deploy.sh`. Details: `apps/api/deploy/scripts/github-actions-setup.md`. |

`.github/workflows/ci.yml` runs lint, typecheck and tests on every pull request.

## Production cutover (one time)

The API currently deploys from the old `alterera/alterera-api` repo into `/var/www/alterera/api`. To move it here without downtime:

1. **GitHub (this repo)** → Settings → Secrets and variables → Actions: add `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_PORT` (same values as the old repo). Create the `production` environment.
2. **Deploy key**: on the VPS, add the public key from `~/.ssh/github_alterera_api.pub` to this repo → Settings → Deploy keys (read only), or create a new one.
3. **On the VPS**:
   ```bash
   git clone git@github.com:alterera/legacy.git /var/www/alterera/monorepo
   cp /var/www/alterera/api/.env /var/www/alterera/monorepo/apps/api/.env
   corepack enable pnpm
   cd /var/www/alterera/monorepo
   pnpm install --frozen-lockfile --filter "@alterera/api..."
   cd apps/api && pnpm run build          # no migrations yet; same schema as today
   pm2 delete alterera-api && pm2 start deploy/pm2/ecosystem.config.cjs && pm2 save
   curl -fsS http://127.0.0.1:3003/health/ready   # port = PORT in apps/api/.env
   ```
   If the health check fails, roll back: `pm2 delete alterera-api && pm2 start /var/www/alterera/api/deploy/pm2/ecosystem.config.cjs`.
4. **Turn on automatic deploys**: add the repository variable `API_DEPLOY_ENABLED=true`, then run **Actions → API · test and deploy** once by hand.
5. **Old repo**: disable its workflow (Actions → Deploy to VPS → Disable) so both repos never deploy at once.
6. **Vercel**: Project → Settings → Git → connect this repo, set Root Directory to `apps/web`, keep the same environment variables. Check a preview deploy, then promote.
7. After a week of clean deploys: archive `alterera/alterera-api` and `imasifakhtar/alterera-web` (Settings → Archive), and remove `/var/www/alterera/api` from the VPS.

## Adding a new app (e.g. shop.alterera.net)

1. `pnpm create next-app apps/shop` and name it `@alterera/shop` in its `package.json`.
2. Add its API module in `apps/api/src/modules/shop` and its domain to the API's `CORS_ORIGINS`.
3. New Vercel project from this repo with Root Directory `apps/shop`; add a CNAME for `shop.alterera.net`.
