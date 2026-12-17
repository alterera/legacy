# Alterera Central API Platform

Modular NestJS backend for [api.alterera.net](https://api.alterera.net).

## Stack

- NestJS 12 (ESM)
- PostgreSQL + Prisma 7
- Redis + BullMQ (optional async webhooks)
- Swagger at `/api/docs`

## Quick start

```bash
cp .env.example .env
pnpm install   # from the monorepo root
docker compose -f docker/docker-compose.yml up -d
pnpm prisma:migrate
pnpm prisma:seed
pnpm dev
```

## API

- Health: `GET /health`, `GET /health/ready`
- Docs: `GET /api/docs`
- WhatsApp webhook: `GET|POST /api/v1/whatsapp/webhook`
- Send message (Milestone 1): `POST /api/v1/whatsapp/messages` with `x-api-key`
- Auth: `POST /api/v1/auth/login`

## Deployment

- **GitHub Actions (production):** push to `main` deploys to the VPS automatically.
- **Setup guide:** [deploy/scripts/github-actions-setup.md](deploy/scripts/github-actions-setup.md)
- **Meta webhook:** [deploy/scripts/register-meta-webhook.md](deploy/scripts/register-meta-webhook.md)
- **Manual deploy on VPS:** `bash deploy/scripts/deploy.sh`
