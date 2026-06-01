---
name: analytics-observability
description: Telemetry, feature flag, Sentry/PostHog, and production-health workflow for product apps.
---

# Analytics Observability

## Rules

- Events describe product facts, not implementation details.
- Feature flags need owner, expected lifetime, rollout plan, and removal trigger.
- Sentry issues should include enough context to identify user impact and owner boundary.
- Do not log secrets, raw tokens, full prompts, or PII-rich payloads by default.
- User-facing degraded states should be explicit and observable.

## Workflow

1. Define the product question or failure mode.
2. Choose event, flag, trace, or log based on the job.
3. Instrument at the boundary where the fact becomes true.
4. Verify in dev/preview before claiming production coverage.
5. Add cleanup/removal criteria for temporary flags and dashboards.
