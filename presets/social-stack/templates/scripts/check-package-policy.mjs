import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const errors = [];

if (!pkg.packageManager?.startsWith("pnpm@11.")) {
  errors.push("packageManager must pin pnpm@11.x");
}

if (pkg.engines?.node !== "24.x") {
  errors.push("engines.node must be 24.x");
}

if (errors.length) {
  console.error("Package policy failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
