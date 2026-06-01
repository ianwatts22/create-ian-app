# Dev Environment

## Setup

```bash
corepack enable
pnpm install
cp .env.example .env.local
```

Fill provider keys for Convex, Clerk, OpenAI, Sentry, and PostHog as needed.

## Checks

```bash
pnpm check
pnpm test
```
