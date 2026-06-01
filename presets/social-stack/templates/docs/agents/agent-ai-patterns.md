# Agent AI Patterns

## Ownership Model

- Backend truth: Convex records, permissions, workflow state, and persisted messages/runs.
- Agent execution: OpenAI Agents SDK runs, handoffs, tools, model calls, and recovery.
- Tool contracts: Zod schemas and code-owned tool descriptions.
- UI transport: browser message shape, optimistic state, stream rendering, and retry affordances.
- MCP: external tool access with read/write approval posture documented per server.

## Tool Design

Prefer a small set of broad, explicit tools:

- create/upsert for known final values
- update/ops for incremental edits
- listOps for ordered collections
- read/search tools with stable, token-efficient output

Avoid prompt-only contracts. If a tool cannot be understood from code and tests, the contract is not real.

## Run State

- Browser request state is disposable.
- Durable run state belongs in the backend.
- Tool writes should be idempotent by call ID or by a stable run/tool/input hash.
- Persist enough trace context to debug without relying on local console memory.

## Failure Policy

- Developer/config errors fail loud.
- User-facing errors are normalized and safe.
- Missing tools, malformed IDs, and bad state transitions should be machine-readable.
- Recovery paths need tests once there is a production user flow.
