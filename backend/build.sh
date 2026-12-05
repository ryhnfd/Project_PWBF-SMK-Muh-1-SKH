#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --no-input

: "${DATABASE_DIRECT_URL:?Set DATABASE_DIRECT_URL to the Neon direct connection string}"
DATABASE_URL="$DATABASE_DIRECT_URL" python manage.py migrate --noinput
DATABASE_URL="$DATABASE_DIRECT_URL" python manage.py seed_smk
