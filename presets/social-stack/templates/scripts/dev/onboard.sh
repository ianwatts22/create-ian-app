#!/usr/bin/env bash
set -euo pipefail

require_cmd() {
  local cmd="$1"
  local hint="$2"
  if ! command -v "$cmd" >/dev/null 2>&1; then
    printf "ERROR: Missing %s. %s\n" "$cmd" "$hint" >&2
    exit 1
  fi
}

require_cmd node "Install Node.js 24.x."
require_cmd pnpm "Run corepack enable so the packageManager pin is honored."
require_cmd rg "Install ripgrep."

corepack enable
pnpm install

if [ ! -f ".env.local" ] && [ -f ".env.example" ]; then
  cp .env.example .env.local
  printf "Created .env.local from .env.example.\n"
fi

printf "Onboarding complete. Fill .env.local, then run pnpm check.\n"
