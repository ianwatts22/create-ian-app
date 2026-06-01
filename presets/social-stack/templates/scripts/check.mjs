import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

function run(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: "inherit" });
  return result.status ?? 1;
}

function runScriptIfPresent(name) {
  if (!pkg.scripts?.[name]) return 0;
  return run("pnpm", ["-s", name]);
}

let exitCode = 0;
exitCode ||= run("node", ["scripts/check-package-policy.mjs"]);
exitCode ||= runScriptIfPresent("lint");
exitCode ||= runScriptIfPresent("lint:ast-grep");

if (existsSync("convex.json") || existsSync("convex")) {
  exitCode ||= run("npx", ["convex", "codegen", "--typecheck=disable"]);
}

exitCode ||= runScriptIfPresent("typecheck");
exitCode ||= runScriptIfPresent("lint:css");

process.exit(exitCode);
