#!/usr/bin/env bash
set -euo pipefail

# Non-interactive SSH sessions don't source ~/.bashrc, so load Node explicitly.
export PATH="/usr/local/bin:/usr/bin:$PATH"
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  set +u
  . "$NVM_DIR/nvm.sh"
  nvm use 22 >/dev/null 2>&1 || nvm use default >/dev/null 2>&1 || true
  set -u
fi

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: node not found for user $(whoami). Install Node 22 (nvm or NodeSource) for this user." >&2
  exit 1
fi
if ! command -v pnpm >/dev/null 2>&1; then
  echo "pnpm not found; enabling it through corepack..."
  corepack enable pnpm 2>/dev/null || npm install -g pnpm@10
fi
if ! command -v pm2 >/dev/null 2>&1; then
  echo "ERROR: pm2 not found. Run: npm install -g pm2" >&2
  exit 1
fi
echo "Using node $(node -v), pnpm $(pnpm -v)"

# The API lives in the monorepo at apps/api.
REPO_DIR="${REPO_DIR:-/var/www/alterera/monorepo}"
APP_DIR="${APP_DIR:-$REPO_DIR/apps/api}"
PM2_CONFIG="${PM2_CONFIG:-$APP_DIR/deploy/pm2/ecosystem.config.cjs}"
PM2_APP_NAME="${PM2_APP_NAME:-alterera-api}"

echo "Installing dependencies for @alterera/api..."
cd "$REPO_DIR"
pnpm install --frozen-lockfile --filter "@alterera/api..."

cd "$APP_DIR"

echo "Running database migrations..."
pnpm exec prisma migrate deploy

echo "Building application..."
pnpm run build

echo "Restarting PM2 process..."
if pm2 describe "$PM2_APP_NAME" > /dev/null 2>&1; then
  pm2 reload "$PM2_CONFIG" --update-env
else
  pm2 start "$PM2_CONFIG"
fi

pm2 save

echo "Deployment complete."
