# Stack Architecture

## Default Shape

This starter assumes a Convex-first product app with a React framework shell.

- Framework: routing, loaders, request parsing, streaming/BFF adapters, browser delivery
- Convex: durable product truth, database, storage, workflows, permissions, scheduled work
- Clerk: identity and session provider
- OpenAI Agents SDK: model execution, handoffs, tools, and run recovery
- UI: interaction state and display adapters
- Observability: Sentry for exceptions/traces, PostHog for product analytics/flags, Axiom-style logs where needed

## TanStack Start Rule

TanStack Start server functions are useful for framework-bound conveniences. They must not become a parallel backend for product state. If a value must survive, be authorized, join with product data, drive permissions, or power automation, put it in Convex.

## Data Rules

- Lists, filters, and sorts should live in backend queries with indexes where practical.
- UI mutations should be intent-based and minimal.
- Optimistic UI is transient only; persisted truth must return from Convex.
- Avoid whole-array replacement from live client snapshots unless the surface is an intentional full-list editor.

## Agent Rules

- Tool contracts live in code, not prompt prose.
- Use Zod schemas as the tool argument source of truth.
- Prefer one broad create/upsert tool plus one explicit ops/update tool over many tiny write tools.
- Persist run state and tool effects through backend adapters, not browser request state.
