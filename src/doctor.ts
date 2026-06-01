import { access, readFile } from "node:fs/promises";
import path from "node:path";

const requiredPaths = [
  "README.md",
  "package.json",
  "src/create.ts",
  "presets/social-stack/dependency-groups.json",
  "presets/social-stack/addons/email/addon.json",
  "presets/social-stack/addons/scraping/addon.json",
  "presets/social-stack/addons/video/addon.json",
  "presets/social-stack/addons/sms/addon.json",
  "presets/social-stack/addons/vectorSearch/addon.json",
  "presets/social-stack/addons/browserAutomation/addon.json",
  "presets/social-stack/manifest.json",
  "presets/social-stack/skill-inventory.json",
  "presets/social-stack/templates/.gitignore",
  "presets/social-stack/templates/AGENTS.md.template",
  "presets/social-stack/templates/docs/agents/agent-ai-patterns.md",
  "presets/social-stack/templates/docs/decisions/0001-stack.md.template",
  "presets/social-stack/templates/docs/operations/runbooks/mcp-policy.md",
  "presets/social-stack/templates/docs/stack/add-ons.md",
  "presets/social-stack/templates/docs/stack/architecture.md",
  "presets/social-stack/templates/docs/stack/best-practices-audit.md",
  "presets/social-stack/templates/docs/stack/red-team.md",
  "presets/social-stack/templates/docs/stack/skill-inventory.json",
  "presets/social-stack/templates/docs/stack/skill-portability.md",
  "presets/social-stack/templates/scripts/skills/audit-skills.mjs",
  "presets/social-stack/templates/scripts/check.mjs",
  "presets/social-stack/templates/scripts/check-package-policy.mjs",
  "presets/social-stack/profiles/tanstack-start/templates/docs/stack/framework-profile.md",
  "presets/social-stack/profiles/next/templates/docs/stack/framework-profile.md",
  "presets/social-stack/profiles/react-router/templates/docs/stack/framework-profile.md",
  "presets/social-stack/templates/scripts/doctor/app-doctor.mjs",
];

async function exists(filePath: string) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const rootDir = process.cwd();
  const missing = [];

  for (const requiredPath of requiredPaths) {
    if (!(await exists(path.join(rootDir, requiredPath)))) {
      missing.push(requiredPath);
    }
  }

  const packageJson = JSON.parse(await readFile(path.join(rootDir, "package.json"), "utf8")) as {
    packageManager?: string;
    engines?: { node?: string };
  };

  if (!packageJson.packageManager?.startsWith("pnpm@11.")) {
    missing.push("package.json packageManager pnpm@11.x");
  }

  if (packageJson.engines?.node !== "24.x") {
    missing.push("package.json engines.node 24.x");
  }

  if (missing.length > 0) {
    console.error("Starter doctor failed:");
    for (const item of missing) {
      console.error(`- ${item}`);
    }
    process.exit(1);
  }

  console.log("Starter doctor passed.");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
