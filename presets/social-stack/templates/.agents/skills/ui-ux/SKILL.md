---
name: ui-ux
description: Runtime UX engineering patterns for route state, client/server boundaries, performance, interaction correctness, and app feel.
---

# UI UX

## Rules

- Keep URL state durable for shareable filters, tabs, and search state.
- Use client islands for interactivity; keep route-level data and auth boundaries explicit.
- Avoid derived state drift. Prefer deriving from canonical data where cheap.
- Stabilize list/table dimensions and keys before optimizing rendering.
- Fix user-visible jank with evidence: profiler, browser trace, or scoped reproduction.

## Workflow

1. Reproduce the behavior.
2. Identify whether the owner is route state, data subscription, render cost, layout, or interaction state.
3. Fix at the owner boundary, not by layering local patches.
4. Verify with the smallest browser/test path that proves the user experience.
