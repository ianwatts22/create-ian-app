---
name: security-review
description: Evidence-backed security review for auth, authorization, webhooks, APIs, secrets, dependency posture, and data exposure.
---

# Security Review

## Rules

- Separate verified facts from assumptions.
- Authn is not authz. Check both.
- Every write path needs scope, actor, validation, and auditability appropriate to risk.
- Webhooks need signature verification, replay handling, and idempotency.
- Do not expose internal diagnostics, raw errors, secrets, or cross-tenant data.

## Workflow

1. Map entrypoints and trust boundaries.
2. Identify data classes and tenant boundaries.
3. Check auth/authz enforcement at backend boundaries.
4. Review external callbacks and background jobs.
5. Prioritize findings by exploitability and impact.
