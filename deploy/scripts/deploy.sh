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

if ! command -v npm >/dev/null 2>&1; then
  echo "ERROR: npm not found for user $(whoami). Install Node 22 (nvm or NodeSource) for this user." >&2
  exit 1
fi
if ! command -v pm2 >/dev/null 2>&1; then
  echo "ERROR: pm2 not found. Run: npm install -g pm2" >&2
  exit 1
fi
echo "Using node $(node -v) from $(command -v node)"

APP_DIR="${APP_DIR:-/var/www/alterera/api}"
PM2_CONFIG="${PM2_CONFIG:-deploy/pm2/ecosystem.config.cjs}"
PM2_APP_NAME="${PM2_APP_NAME:-alterera-api}"

cd "$APP_DIR"

echo "Installing dependencies..."
if ! npm ci; then
  echo "npm ci failed; falling back to npm install..."
  npm install
fi

echo "Running database migrations..."
npx prisma migrate deploy

echo "Building application..."
npm run build

echo "Restarting PM2 process..."
if pm2 describe "$PM2_APP_NAME" > /dev/null 2>&1; then
  pm2 reload "$PM2_CONFIG" --update-env
else
  pm2 start "$PM2_CONFIG"
fi

pm2 save

echo "Deployment complete."
