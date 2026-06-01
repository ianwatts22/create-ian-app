# Best Practices Audit

This document records what the starter is trying to preserve from Social Glass without copying Social Glass domain code.

## Captured

- Convex owns durable backend truth.
- Framework routes/server functions stay thin.
- Agent tool contracts live in code/Zod, not prompt prose.
- MCP writes are approval-gated and scoped.
- Agent run ownership, tool design, and failure policy are captured in `docs/agents/agent-ai-patterns.md`.
- Skills are treated as operator workflow memory, with default/optional/excluded buckets.
- Generated apps get a cheap `doctor:app` setup gate.
- `pnpm check` is layered and avoids assuming Convex/CSS tooling before those features exist.
- Basic ast-grep rules catch raw user-facing error leakage and raw OpenAI imports for agentic logic.
- Observability ownership is explicit before telemetry accretes.
- Dependency hardening starts with Node/pnpm pins and release-age policy.

## Still Not Fully Captured

- The generator does not install dependency groups yet.
- Framework profiles and add-ons add docs today; they do not run upstream CLIs or install providers.
- No self-test snapshots the generated tree yet.
- No full ADR generator yet beyond the initial stack ADR template.

## Bar For Completion

The starter is ready for real use when it can:

1. Create or overlay a TanStack Start app.
2. Install or clearly print required dependency groups.
3. Generate the default skill/docs/check/doctor structure.
4. Run a fixture smoke that proves `doctor:app` and `skills:audit` pass.
5. Keep project-specific Social Glass procedures out of the default output.
