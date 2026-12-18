# Alterera WhatsApp Manager

Internal dashboard for the company WhatsApp Business number, at **wa.alterera.net**.
It is a Next.js 16 frontend over the central API (`apps/api`) and never talks to the database or Meta directly.

## Run locally

```bash
cp apps/whatsapp/.env.example apps/whatsapp/.env.local   # set API_URL
pnpm dev:api        # API on :3003 (PORT=3003 in apps/api/.env)
pnpm dev:whatsapp   # http://localhost:3001
```

Sign in with a staff account from the API (`pnpm --filter @alterera/api prisma:seed` creates the first admin).

## How it fits together

- **Auth**: `app/actions/auth.ts` logs in through `POST /auth/login` and keeps the access and refresh tokens in httpOnly cookies (`lib/server/session.ts`). Browser JavaScript never sees a token.
- **API calls**: the browser calls `/api/wa/<path>` (`app/api/wa/[...path]/route.ts`), which adds the token and forwards the call to `API_URL`. Only the routes in its allowlist pass. On a 401 the client refreshes once through `/api/session/refresh` and retries (`lib/client/api.ts`).
- **Pages**: `proxy.ts` sends visitors without a session to `/login`. Data is loaded in the browser with TanStack Query (`lib/client/queries.ts`). The inbox refreshes every 5 seconds and the open chat every 3 seconds until the API can push live updates.
- **Roles**: viewers can read; operators and above can reply and change chat status; admins can sync templates. The API enforces this, and the UI hides what you can't do.
- **24-hour rule**: free-form text is only allowed within 24 hours of the customer's last message. After that the composer offers approved templates.

## UI

shadcn/ui (`base-lyra` style, Base UI primitives) with Tailwind 4 and Phosphor icons. Brand tokens are in `app/globals.css`: navy `#192448` and signal green `#44D975`, which always carries navy text. The chart series colors (`--chart-1`, `--chart-2`) were checked with the dataviz palette validator for light and dark mode.

## Deploy (Vercel)

New project from this repo, Root Directory `apps/whatsapp`, environment variable `API_URL=https://api.alterera.net/api/v1`, domain `wa.alterera.net`.
`vercel.json` skips builds when nothing in this app changed. The API needs no CORS change, because only the Next.js server calls it.
