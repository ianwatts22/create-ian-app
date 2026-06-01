import { access, readFile } from "node:fs/promises";

const requiredPaths = [
  "AGENTS.md",
  ".agents/skills/agents/SKILL.md",
  ".agents/skills/testing/SKILL.md",
  ".codex/config.toml",
  ".env.example",
  ".gitignore",
  "docs/decisions/0001-stack.md",
  "docs/stack/add-ons.md",
  "docs/stack/architecture.md",
  "docs/stack/best-practices-audit.md",
  "docs/stack/framework-profile.md",
  "docs/stack/red-team.md",
  "docs/stack/recommended-dependencies.md",
  "docs/stack/skill-inventory.json",
  "docs/stack/skill-portability.md",
  "scripts/check.mjs",
  "scripts/check-package-policy.mjs",
];

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const missing = [];
for (const path of requiredPaths) {
  if (!(await exists(path))) missing.push(path);
}

const pkg = JSON.parse(await readFile("package.json", "utf8"));
if (!pkg.packageManager?.startsWith("pnpm@11.")) missing.push("packageManager pnpm@11.x");
if (pkg.engines?.node !== "24.x") missing.push("engines.node 24.x");
for (const script of ["check", "doctor:app", "lint:ast-grep", "skills:audit", "test", "typecheck"]) {
  if (!pkg.scripts?.[script]) missing.push(`scripts.${script}`);
}

if (missing.length) {
  console.error("App doctor failed:");
  for (const item of missing) console.error(`- ${item}`);
  process.exit(1);
}

console.log("App doctor passed.");
