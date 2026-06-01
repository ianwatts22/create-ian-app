# Starter Red Team

This starter is useful only if it captures operating discipline, not nostalgia for Social Glass.

## Current Risks

1. The generator is still an overlay, not a full upstream orchestrator. It should eventually call the current framework CLI, then apply the profile.
2. `package.json` merging is intentionally conservative. It adds missing scripts but does not install dependencies yet; dependency groups are recorded in `presets/social-stack/dependency-groups.json`.
3. Skills are copied as lean generic versions. That is correct for bootstrapping, but a real app should delete unused skills after the first vertical slice.
4. MCP config is a template. Write-capable servers must stay approval-gated and should not ship with real production endpoints by default.
5. The default framework is TanStack Start, but the app must not use server functions as durable backend truth. Convex owns product state.
6. Test infrastructure is scaffolded before product flows exist. The generated `doctor:app` gate should stay cheap and deterministic; product smokes should be added later.

## Improve Next

- Add a `--framework tanstack-start|next|react-router` option with framework-specific overlays.
- Add a `--dry-run` mode that prints files and package mutations before writing.
- Teach the generator to install selected dependency groups from `dependency-groups.json`.
- Add a generated `docs/decisions/0001-stack.md` ADR from the selected profile.
- Snapshot the generated fixture tree in `test:starter` once the output stabilizes.
