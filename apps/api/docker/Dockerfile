# Build from the monorepo root:
#   docker build -f apps/api/docker/Dockerfile -t alterera-api .
FROM node:22-alpine AS base
RUN corepack enable pnpm
WORKDIR /repo

FROM base AS builder
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json .npmrc ./
COPY apps/api/package.json apps/api/
RUN pnpm install --frozen-lockfile --filter "@alterera/api..."
COPY apps/api apps/api
RUN pnpm --filter @alterera/api run build \
 && pnpm --filter @alterera/api deploy --prod --legacy /out \
 && rm -rf /out/dist /out/src/generated && mkdir -p /out/src \
 && cp -r apps/api/dist /out/dist \
 && cp -r apps/api/src/generated /out/src/generated

FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /out ./
EXPOSE 3000
CMD ["node", "dist/main.js"]
