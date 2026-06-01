import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

async function exists(filePath: string) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function run(cmd: string, args: string[], cwd: string) {
  const result = spawnSync(cmd, args, { cwd, encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error([
      `${cmd} ${args.join(" ")} failed with ${result.status}`,
      result.stdout,
      result.stderr,
    ].filter(Boolean).join("\n"));
  }
  return result.stdout;
}

async function assertFile(root: string, relativePath: string) {
  const filePath = path.join(root, relativePath);
  if (!(await exists(filePath))) {
    throw new Error(`Missing generated file: ${relativePath}`);
  }
}

async function resolveCreateCommand() {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const compiledCreate = path.join(scriptDir, "create.js");
  if (await exists(compiledCreate)) {
    return { cmd: process.execPath, prefixArgs: [compiledCreate] };
  }

  const localTsx = path.join(process.cwd(), "node_modules", ".bin", process.platform === "win32" ? "tsx.cmd" : "tsx");
  if (await exists(localTsx)) {
    return { cmd: localTsx, prefixArgs: ["src/create.ts"] };
  }

  return { cmd: "tsx", prefixArgs: ["src/create.ts"] };
}

async function main() {
  const fixtureRoot = await mkdtemp(path.join(os.tmpdir(), "create-ian-app-self-test-"));
  const appDir = path.join(fixtureRoot, "fixture-app");
  const createCommand = await resolveCreateCommand();

  try {
    run(createCommand.cmd, [...createCommand.prefixArgs, appDir, "--framework", "tanstack-start", "--force"], process.cwd());

    const requiredFiles = [
      "AGENTS.md",
      ".agents/skills/agents/SKILL.md",
      ".agents/skills/analytics-observability/SKILL.md",
      ".agents/skills/convex/SKILL.md",
      ".agents/skills/design/SKILL.md",
      ".agents/skills/product-rollouts/SKILL.md",
      ".agents/skills/security-review/SKILL.md",
      ".agents/skills/testing/SKILL.md",
      ".agents/skills/ui-ux/SKILL.md",
      ".codex/config.toml",
      "docs/agents/agent-ai-patterns.md",
      "docs/operations/runbooks/mcp-policy.md",
      "docs/stack/add-ons.md",
      "docs/stack/architecture.md",
      "docs/stack/best-practices-audit.md",
      "docs/stack/framework-profile.md",
      "docs/stack/skill-inventory.json",
      "docs/stack/red-team.md",
      "docs/stack/skill-portability.md",
      "scripts/doctor/app-doctor.mjs",
      "scripts/skills/audit-skills.mjs",
    ];

    for (const file of requiredFiles) {
      await assertFile(appDir, file);
    }

    const packageJson = JSON.parse(await readFile(path.join(appDir, "package.json"), "utf8")) as {
      packageManager?: string;
      engines?: { node?: string };
      scripts?: Record<string, string>;
    };

    if (packageJson.packageManager !== "pnpm@11.1.0") {
      throw new Error(`Unexpected packageManager: ${packageJson.packageManager ?? "missing"}`);
    }
    if (packageJson.engines?.node !== "24.x") {
      throw new Error(`Unexpected engines.node: ${packageJson.engines?.node ?? "missing"}`);
    }
    for (const script of ["check", "doctor:app", "lint", "lint:ast-grep", "skills:audit", "test", "typecheck"]) {
      if (!packageJson.scripts?.[script]) {
        throw new Error(`Missing package script: ${script}`);
      }
    }

    const frameworkProfile = await readFile(path.join(appDir, "docs/stack/framework-profile.md"), "utf8");
    if (!frameworkProfile.includes("TanStack Start")) {
      throw new Error("Framework profile did not render TanStack Start profile.");
    }

    run(process.execPath, ["scripts/doctor/app-doctor.mjs"], appDir);
    run(process.execPath, ["scripts/skills/audit-skills.mjs"], appDir);
    const dryRun = run(
      createCommand.cmd,
      [...createCommand.prefixArgs, path.join(fixtureRoot, "dry-run-app"), "--framework", "react-router", "--addon", "email", "--dry-run"],
      process.cwd(),
    );
    if (!dryRun.includes("Framework: react-router") || !dryRun.includes("framework-profile.md")) {
      throw new Error("Dry-run output did not include expected framework profile evidence.");
    }
    if (!dryRun.includes("Selected add-ons: email") || !dryRun.includes("add-ons/email.md")) {
      throw new Error("Dry-run output did not include expected add-on evidence.");
    }

    console.log("Starter self-test passed.");
  } finally {
    await rm(fixtureRoot, { recursive: true, force: true });
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
