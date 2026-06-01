# Skill Portability

Use this when deciding what to copy from Social Glass into a new project.

## Copy By Default, But Generalize

- `agents`: reusable ownership boundaries for OpenAI Agents SDK, tools, MCP, and runtime state.
- `testing`: reusable validation router and QA discipline.
- `analytics-observability`: reusable telemetry, feature flag, Sentry/PostHog workflow.
- `ui-ux`: reusable route-state, performance, and interaction-quality playbook.
- `design`: reusable design-system guardrails after removing Social Glass brand specifics.
- `security-review`: reusable evidence-backed review workflow.
- `product-rollouts`: reusable rollout gates and rollback criteria.

## Keep Optional

- `apify-ultimate-scraper`: only for data-ingest/research products.
- `browserbase-cli` and `fetch`: only when those tools are part of the workflow.
- `resend`: only for email products or inbound agent inboxes.
- Convex component/migration/performance skills: useful when doing that specific work, but too much for every generated app.

## Do Not Copy By Default

- `customer-support`: Social Glass SMS opt-out flow.
- `pipeline-analysis`: Social Glass Apify/Mux/post-processing spend analysis.
- `survey-cleaning`: Social Glass survey import normalization.
- Brand-specific design references, client names, payout flows, production IDs, and real MCP endpoints.

## Rule

Start broad enough that agents behave well. Then delete skills that do not survive contact with the product's first real vertical slice.
