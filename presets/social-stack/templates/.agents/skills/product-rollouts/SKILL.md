---
name: product-rollouts
description: Plan and execute feature rollouts with flags, staged exposure, go/no-go gates, and rollback criteria.
---

# Product Rollouts

## Rollout Contract

Every meaningful rollout should define:

- owner
- target cohort
- flag or exposure mechanism
- success metric
- failure signal
- rollback path
- cleanup date or condition

## Flow

1. Ship behind a flag when production harm is plausible.
2. Validate in preview or dev with realistic data.
3. Expose to the smallest useful cohort.
4. Watch telemetry and support channels.
5. Remove the flag after the rollout is complete.
