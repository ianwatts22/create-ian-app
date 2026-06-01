# Stack Red Team

## Highest-Risk Failure Modes

1. **Framework backend drift**: TanStack Start server functions slowly accumulate product writes, auth policy, and state. Countermeasure: Convex owns durable state and permissions.
2. **Skill cargo culting**: project-specific Social Glass skills leak into unrelated products. Countermeasure: classify skills as default, optional, or do-not-copy.
3. **Prompt-contract drift**: agent instructions describe tool behavior differently than code. Countermeasure: tool names, args, and descriptions live in code/Zod; prompts reference behavior, not schemas.
4. **MCP blast radius**: a generated app ships write-capable production MCPs. Countermeasure: MCP templates use placeholders and approval-gated write tools.
5. **Testing theater**: generated tests/checks exist but do not cover setup failure or product-critical paths. Countermeasure: keep `doctor:app` deterministic and add flow-specific smokes as soon as the product exists.
6. **Observability afterthought**: telemetry names, flags, and error normalization are added late. Countermeasure: define event/flag ownership early and block raw backend errors in UI.
7. **Dependency churn**: greenfield projects chase framework/library updates before product shape is known. Countermeasure: pnpm release-age policy, pinned Node/pnpm, and meaningful-change dependency reviews.

## Current Recommendation

Default to TanStack Start for Convex-first product apps. Use Next for marketing-heavy or deeply Vercel-paved apps. Consider React Router Framework Mode only if TanStack Start friction becomes the dominant cost.
