import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { copyTemplateDirectory, exists, isEmptyDirectory, listTemplateFiles } from "./lib/files.js";

type Manifest = {
  name: string;
  defaultFramework: string;
  description: string;
  nextSteps: string[];
  frameworkProfiles?: Record<string, { status: string; reason: string }>;
};

type DependencyGroups = {
  runtimeCore?: string[];
  frameworkProfiles?: Record<string, string[]>;
  backend?: string[];
  auth?: string[];
  agents?: string[];
  ui?: string[];
  observability?: string[];
  testingQuality?: string[];
  optionalIntegrations?: Record<string, string[]>;
  policy?: string;
};

type AddonManifest = {
  name: string;
  description: string;
  dependencyGroup?: string;
  docs?: string[];
};

type PackageJson = {
  name?: string;
  version?: string;
  private?: boolean;
  type?: string;
  packageManager?: string;
  engines?: Record<string, string>;
  scripts?: Record<string, string>;
};

const defaultPreset = "social-stack";

function usage() {
  return [
    "Usage:",
    "  pnpm create -- <target-dir> [--preset social-stack] [--framework tanstack-start] [--addon email] [--force] [--dry-run]",
    "",
    "Examples:",
    "  pnpm create -- ../my-new-app",
    "  pnpm create -- /path/to/my-new-app --framework tanstack-start --addon email --force",
    "  pnpm create -- ../my-new-app --dry-run",
  ].join("\n");
}

function parseArgs(argv: string[]) {
  const args = [...argv];
  const options = {
    target: "",
    preset: defaultPreset,
    framework: "",
    addons: [] as string[],
    force: false,
    dryRun: false,
  };

  while (args.length > 0) {
    const arg = args.shift();
    if (!arg) {
      continue;
    }

    if (arg === "--preset") {
      options.preset = args.shift() ?? "";
      continue;
    }

    if (arg === "--framework") {
      options.framework = args.shift() ?? "";
      continue;
    }

    if (arg === "--addon") {
      const addon = args.shift() ?? "";
      if (!addon) {
        throw new Error("--addon requires a value");
      }
      options.addons.push(addon);
      continue;
    }

    if (arg === "--force") {
      options.force = true;
      continue;
    }

    if (arg === "--dry-run") {
      options.dryRun = true;
      continue;
    }

    if (arg.startsWith("--")) {
      throw new Error(`Unknown option: ${arg}`);
    }

    if (!options.target) {
      options.target = arg;
      continue;
    }

    throw new Error(`Unexpected argument: ${arg}`);
  }

  if (!options.target) {
    throw new Error(usage());
  }

  return options;
}

async function readManifest(presetDir: string) {
  return JSON.parse(await readFile(path.join(presetDir, "manifest.json"), "utf8")) as Manifest;
}

async function readAddonManifest(presetDir: string, addon: string) {
  const addonManifestPath = path.join(presetDir, "addons", addon, "addon.json");
  if (!(await exists(addonManifestPath))) {
    return null;
  }

  return JSON.parse(await readFile(addonManifestPath, "utf8")) as AddonManifest;
}

async function readDependencyGroups(presetDir: string) {
  const dependencyGroupsPath = path.join(presetDir, "dependency-groups.json");
  if (!(await exists(dependencyGroupsPath))) {
    return null;
  }

  return JSON.parse(await readFile(dependencyGroupsPath, "utf8")) as DependencyGroups;
}

function uniqueSorted(values: string[]) {
  return [...new Set(values)].sort();
}

function plannedDependencies(groups: DependencyGroups | null, framework: string, addons: string[]) {
  if (!groups) {
    return [];
  }

  return uniqueSorted([
    ...(groups.runtimeCore ?? []),
    ...(groups.frameworkProfiles?.[framework] ?? []),
    ...(groups.backend ?? []),
    ...(groups.auth ?? []),
    ...(groups.agents ?? []),
    ...(groups.ui ?? []),
    ...(groups.observability ?? []),
    ...(groups.testingQuality ?? []),
    ...addons.flatMap((addon) => groups.optionalIntegrations?.[addon] ?? []),
  ]);
}

async function validateAddons(presetDir: string, dependencyGroups: DependencyGroups | null, addons: string[]) {
  const uniqueAddons = uniqueSorted(addons);
  for (const addon of uniqueAddons) {
    const hasDependencyGroup = Boolean(dependencyGroups?.optionalIntegrations?.[addon]);
    const hasAddonManifest = Boolean(await readAddonManifest(presetDir, addon));
    if (!hasDependencyGroup && !hasAddonManifest) {
      const known = uniqueSorted([
        ...Object.keys(dependencyGroups?.optionalIntegrations ?? {}),
      ]).join(", ");
      throw new Error(`Unknown add-on: ${addon}. Available: ${known || "none"}`);
    }
  }

  return uniqueAddons;
}

function resolveFramework(manifest: Manifest, requestedFramework: string) {
  const framework = requestedFramework || manifest.defaultFramework;
  if (!framework) {
    throw new Error("No framework requested and manifest.defaultFramework is empty.");
  }

  if (manifest.frameworkProfiles && !manifest.frameworkProfiles[framework]) {
    const allowed = Object.keys(manifest.frameworkProfiles).sort().join(", ");
    throw new Error(`Unknown framework profile: ${framework}. Available: ${allowed}`);
  }

  return framework;
}

async function findRootDir(startDir: string, preset: string) {
  let current = startDir;

  while (true) {
    if (await exists(path.join(current, "presets", preset, "manifest.json"))) {
      return current;
    }

    const parent = path.dirname(current);
    if (parent === current) {
      throw new Error(`Could not find presets/${preset}/manifest.json from ${startDir}`);
    }
    current = parent;
  }
}

const starterScripts = {
  check: "node scripts/check.mjs",
  "doctor:app": "node scripts/doctor/app-doctor.mjs",
  lint: "eslint .",
  "discover:dead": "knip --no-config-hints",
  "discover:deps": "depcruise -c .dependency-cruiser.js --output-type err-long src app components lib convex hooks scripts tests",
  "discover:dup": "jscpd -c .jscpd.json .",
  "lint:ast-grep": "pnpm exec sg scan --report-style=short",
  "skills:audit": "node scripts/skills/audit-skills.mjs",
  test: "vitest run",
  "test:e2e": "playwright test",
  typecheck: "tsc --noEmit",
} satisfies Record<string, string>;

function mergePackageJson(existing: PackageJson, projectName: string) {
  return {
    ...existing,
    name: existing.name ?? projectName,
    version: existing.version ?? "0.1.0",
    private: existing.private ?? true,
    type: existing.type ?? "module",
    packageManager: existing.packageManager ?? "pnpm@11.1.0",
    engines: {
      ...existing.engines,
      node: existing.engines?.node ?? "24.x",
    },
    scripts: {
      dev: "vite --host localhost",
      ...starterScripts,
      ...existing.scripts,
    },
  } satisfies PackageJson;
}

async function ensurePackageJson(targetDir: string, projectName: string) {
  const packageJsonPath = path.join(targetDir, "package.json");
  if (await exists(packageJsonPath)) {
    const existing = JSON.parse(await readFile(packageJsonPath, "utf8")) as PackageJson;
    const merged = mergePackageJson(existing, projectName);
    await writeFile(packageJsonPath, `${JSON.stringify(merged, null, 2)}\n`, "utf8");
    return;
  }

  const fresh = mergePackageJson({}, projectName);
  await writeFile(packageJsonPath, `${JSON.stringify(fresh, null, 2)}\n`, "utf8");
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const rootDir = await findRootDir(path.dirname(fileURLToPath(import.meta.url)), options.preset);
  const presetDir = path.join(rootDir, "presets", options.preset);
  const templatesDir = path.join(presetDir, "templates");

  if (!(await exists(presetDir))) {
    throw new Error(`Preset not found: ${options.preset}`);
  }

  const targetDir = path.resolve(process.cwd(), options.target);
  if (!options.force && !options.dryRun && !(await isEmptyDirectory(targetDir))) {
    throw new Error(`Target exists and is not empty. Re-run with --force to overlay: ${targetDir}`);
  }

  const projectName = path.basename(targetDir);
  const manifest = await readManifest(presetDir);
  const framework = resolveFramework(manifest, options.framework);
  const dependencyGroups = await readDependencyGroups(presetDir);
  const addons = await validateAddons(presetDir, dependencyGroups, options.addons);
  const profileTemplatesDir = path.join(presetDir, "profiles", framework, "templates");
  const vars = {
    PROJECT_NAME: projectName,
    PROJECT_ROOT: targetDir,
    DEFAULT_FRAMEWORK: framework,
  };

  if (options.dryRun) {
    const baseFiles = await listTemplateFiles(templatesDir);
    const profileFiles = await listTemplateFiles(profileTemplatesDir);
    console.log(`Dry run for ${targetDir}`);
    console.log(`Preset: ${options.preset}`);
    console.log(`Framework: ${framework}`);
    console.log(`Would merge package.json scripts: ${Object.keys(starterScripts).sort().join(", ")}`);
    if (addons.length > 0) {
      console.log(`Selected add-ons: ${addons.join(", ")}`);
    }
    const dependencies = plannedDependencies(dependencyGroups, framework, addons);
    if (dependencies.length > 0) {
      console.log(`Planned dependency groups (${dependencies.length} packages, not installed yet): ${dependencies.join(", ")}`);
    }
    console.log("Would copy base templates:");
    for (const file of baseFiles) console.log(`- ${file}`);
    if (profileFiles.length > 0) {
      console.log("Would copy framework profile templates:");
      for (const file of profileFiles) console.log(`- ${file}`);
    }
    for (const addon of addons) {
      const addonTemplatesDir = path.join(presetDir, "addons", addon, "templates");
      const addonFiles = await listTemplateFiles(addonTemplatesDir);
      if (addonFiles.length > 0) {
        console.log(`Would copy add-on templates (${addon}):`);
        for (const file of addonFiles) console.log(`- ${file}`);
      }
    }
    return;
  }

  await mkdir(targetDir, { recursive: true });
  await ensurePackageJson(targetDir, projectName);
  await copyTemplateDirectory(templatesDir, targetDir, vars, { force: options.force });
  if (await exists(profileTemplatesDir)) {
    await copyTemplateDirectory(profileTemplatesDir, targetDir, vars, { force: options.force });
  }
  for (const addon of addons) {
    const addonTemplatesDir = path.join(presetDir, "addons", addon, "templates");
    if (await exists(addonTemplatesDir)) {
      await copyTemplateDirectory(addonTemplatesDir, targetDir, vars, { force: options.force });
    }
  }

  console.log(`Created Ian app overlay in ${targetDir}`);
  console.log(`Framework profile: ${framework}`);
  if (addons.length > 0) {
    console.log(`Add-ons: ${addons.join(", ")}`);
  }
  console.log("");
  console.log("Next steps:");
  for (const step of manifest.nextSteps) {
    console.log(`- ${step}`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
