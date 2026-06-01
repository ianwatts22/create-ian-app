# Recommended Dependencies

The generator should eventually manage these groups explicitly. For now, use this as the source checklist when turning the overlay into a full package installer.

## Runtime Core

- React + selected framework profile (`tanstack-start` by default)
- Convex + `convex-helpers`
- Clerk SDK for the selected framework
- Zod
- Effect
- OpenAI + OpenAI Agents SDK
- date-fns, es-toolkit, p-map

## UI

- Tailwind
- shadcn/Radix primitives
- lucide-react
- sonner
- TanStack Table / Virtual when data-heavy tables exist
- Recharts only when the app has real charting needs

## Observability

- Sentry SDK for the selected framework
- PostHog browser and node/server SDKs
- Deployment analytics only when the deployment platform adds signal not already covered

## Testing And Quality

- TypeScript
- Vitest
- Playwright
- ESLint
- ast-grep CLI
- Knip
- dependency-cruiser
- jscpd
- stylelint only when CSS files are first-class source

## Optional Integrations

- Apify, Mux, Twilio, Resend, Turbopuffer, Google GenAI, and provider MCPs belong behind explicit feature flags or add-on profiles, not the default app.
