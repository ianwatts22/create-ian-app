---
name: agents
description: Maintain agent, tool, MCP, and runtime ownership boundaries for OpenAI Agents SDK based product apps.
---

# Agents

## Invariants

- One orchestration path per surface.
- Thin framework entrypoints: auth, parsing, dependency wiring, scheduling, cleanup.
- Convex owns durable product truth, run rows, messages, permissions, and persistence.
- OpenAI Agents SDK owns model execution, tools, handoffs, and run recovery.
- UI adapters own browser message shape and request transport only.
- Keep tool contracts small, explicit, and code-owned.
- Fail loud for missing tools/config and malformed state.

## Tool Contracts

- Use Zod for tool args.
- Use `.nullable()` rather than `.optional()` for OpenAI tool args.
- Prefer create/upsert tools for known final values and ops tools for incremental edits.
- Ordered collections should use path-scoped list ops with ID-relative anchors.
- Tool descriptions in code are source of truth. Prompt text should not duplicate schema details.
- Write tools should return structured summaries, not only prose.

## MCP

- Default MCP servers to read-only.
- Write tools require approval and narrow scope.
- Do not commit bearer tokens or production endpoints that imply ambient write access.

## Workflow

1. Identify the owner boundary: backend truth, agent execution, UI transport, or tool contract.
2. Prefer deleting duplicate paths before adding another abstraction.
3. Keep product writes behind scoped backend adapters.
4. Add trace/export support before debugging becomes guesswork.
5. Validate with targeted tests and one real runtime smoke once flows exist.
