# Observability Runbook

## Ownership

- Sentry: exceptions, traces, source maps, regressions, user-impacting failures
- PostHog: product analytics, funnels, feature flags, experiment exposure
- Logs: request/background-job breadcrumbs and operational debugging

## Rules

- Instrument product events at the boundary where the product fact becomes true.
- Do not use analytics as durable product state.
- Feature flags need owner, expected lifetime, rollout plan, and removal trigger.
- User-visible errors must use safe messages. Do not display raw backend errors.
- Production health summaries should cite evidence: event names, issue IDs, deploys, timestamps, affected users, and sampled traces.

## Starter Checklist

- Add Sentry SDK for the selected framework profile.
- Add PostHog browser and server clients only where the app needs them.
- Create a telemetry naming doc before the third event is added.
- Add kill-switch docs only when there is a real production-harm path.
