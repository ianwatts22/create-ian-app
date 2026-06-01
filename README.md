# create-ian-app

Ian's greenfield app starter. This is intentionally a starter generator, not a Social Glass clone.

The default profile is a Convex-first React app shell using TanStack Start. It adds the operating system that tends to matter across projects: repo instructions, Codex/MCP config templates, local dev scripts, testing gates, agent workflow docs, observability runbooks, and skill structure.

## Usage

For the cleanest app, create the upstream framework app first, then apply this overlay:

```bash
npx @tanstack/cli@latest create
pnpm --dir /path/to/create-ian-app create -- /path/to/my-new-app --force
```

Then:

```bash
cd /path/to/my-new-app
pnpm install
pnpm doctor:app
pnpm check
```

Starter development checks:

```bash
pnpm check
pnpm test:starter
```

The preset records dependency groups in `presets/social-stack/dependency-groups.json`; the generator prints structure today and should eventually install selected groups intentionally.

## Default Direction

- Default framework: TanStack Start
- Secondary profile to add later: Next.js
- Possible fallback profile: React Router Framework Mode
- Backend truth: Convex
- Auth: Clerk
- UI: Tailwind + shadcn/Radix style primitives
- Agents: OpenAI Agents SDK conventions, Zod tool schemas, MCP templates
- Checks: lint, ast-grep, Convex codegen where applicable, typecheck, Vitest, Playwright
- Ops: PM2 dev services, Vercel env/link helpers, Sentry/PostHog runbooks

## What Belongs Here

Copy reusable operating structure, not product domain state:

- Good: agent ownership boundaries, tool-contract rules, testing routers, observability workflow, dependency policy, MCP approval posture.
- Bad: Social Glass schema, organization-specific prompts, client workflows, payout logic, SMS support procedures, survey-cleaning mappings.

See `docs/starter-red-team.md` for the current hard critique of the starter itself.
