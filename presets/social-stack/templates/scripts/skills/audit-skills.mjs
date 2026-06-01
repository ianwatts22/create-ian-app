import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const inventoryPath = path.join("docs", "stack", "skill-inventory.json");
const skillsDir = path.join(".agents", "skills");

if (!existsSync(inventoryPath)) {
  console.error(`Missing ${inventoryPath}`);
  process.exit(1);
}

const inventory = JSON.parse(readFileSync(inventoryPath, "utf8"));
const presentSkills = existsSync(skillsDir)
  ? readdirSync(skillsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
  : [];

const expectedDefault = (inventory.defaultCopyGeneralized ?? []).map((entry) => entry.name).sort();
const missingDefaults = expectedDefault.filter((skill) => !presentSkills.includes(skill));
const extraSkills = presentSkills.filter((skill) => !expectedDefault.includes(skill));

console.log("Skill inventory audit");
console.log(`Default expected: ${expectedDefault.join(", ") || "none"}`);
console.log(`Present: ${presentSkills.join(", ") || "none"}`);

if (extraSkills.length) {
  console.log(`Extra local skills: ${extraSkills.join(", ")}`);
  console.log("Review whether each extra skill is product-specific, optional-by-feature, or should be deleted.");
}

if (missingDefaults.length) {
  console.error(`Missing default skills: ${missingDefaults.join(", ")}`);
  process.exit(1);
}

console.log("Skill inventory audit passed.");
