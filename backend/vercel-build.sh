#!/usr/bin/env bash
set -euo pipefail

if [ "${VERCEL_ENV:-}" = "production" ]; then
  : "${DATABASE_DIRECT_URL:?Set DATABASE_DIRECT_URL to the Neon direct connection string}"
  DATABASE_URL="$DATABASE_DIRECT_URL" python manage.py migrate --noinput
  DATABASE_URL="$DATABASE_DIRECT_URL" python manage.py seed_smk
fi
