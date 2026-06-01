---
name: testing
description: Choose and run the smallest reliable validation path for app changes, setup, browser behavior, and production-risk flows.
---

# Testing

Use the smallest test that proves the behavior, then broaden when the blast radius warrants it.

## Core Commands

- Setup doctor: `pnpm doctor:app`
- Fast gate: `pnpm check`
- Unit tests: `pnpm test`
- Targeted Vitest: `pnpm exec vitest run <file...>`
- Playwright e2e: `pnpm test:e2e`

## Router

| Need | Use |
| --- | --- |
| Setup/env/config sanity | `pnpm doctor:app` |
| Pure helpers and backend contracts | targeted Vitest |
| Browser interactions and responsive behavior | Playwright or browser automation |
| Agent/tool changes | unit tests for schemas/transforms plus one runtime smoke |
| Production-risk changes | preview/prod smoke with explicit rollback plan |

## Rules

- Prefer deterministic scripts for repeatable checks.
- Use browser automation for visible UI behavior.
- Check relevant local service logs before blaming UI code when a local flow is broken.
- Do not claim a fix is verified if the relevant command did not run or failed.
- Add flow-specific smokes as soon as the first product-critical path exists.
