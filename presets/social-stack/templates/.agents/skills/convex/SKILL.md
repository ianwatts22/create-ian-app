---
name: convex
description: Convex implementation guidance for Convex-first product apps. Use when editing schema, functions, indexes, migrations, auth integration, file storage, workflows, or Convex-backed UI.
---

# Convex

## Invariants

- Convex owns durable product truth, permissions, workflows, storage, and long-running state.
- Framework server functions are adapters, not a second backend.
- Prefer indexed queries for growing tables.
- Avoid unbounded `collect()` on product tables.
- Use explicit arg validators. Use `v.any()` for returns when TypeScript/schema-derived types are stronger than duplicated validators.
- For updates, omit unchanged fields. Never send `undefined` into patch payloads.
- Remember `ctx.db.patch` is shallow; merge nested objects server-side.

## Workflow

1. Identify table/query/mutation ownership before editing UI.
2. Check schema and indexes before writing a query.
3. Keep client mutations intent-based and small.
4. Add migration/backfill docs before large data-shape changes.
5. Validate with codegen, typecheck, and targeted tests.
