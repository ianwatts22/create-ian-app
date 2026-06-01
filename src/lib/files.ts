import { constants } from "node:fs";
import { access, cp, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

export async function exists(filePath: string) {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

export async function isEmptyDirectory(dirPath: string) {
  if (!(await exists(dirPath))) {
    return true;
  }

  const dirStat = await stat(dirPath);
  if (!dirStat.isDirectory()) {
    return false;
  }

  const entries = await readdir(dirPath);
  return entries.length === 0;
}

export async function listTemplateFiles(source: string, base = source): Promise<string[]> {
  if (!(await exists(source))) {
    return [];
  }

  const entries = await readdir(source, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listTemplateFiles(sourcePath, base)));
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    const relativePath = path.relative(base, sourcePath).replace(/\.template$/, "");
    files.push(relativePath);
  }

  return files.sort();
}

export async function copyTemplateDirectory(
  source: string,
  target: string,
  vars: Record<string, string>,
  options: { force: boolean },
) {
  await mkdir(target, { recursive: true });
  const entries = await readdir(source, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      await copyTemplateDirectory(sourcePath, targetPath, vars, options);
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    if (entry.name.endsWith(".template")) {
      const rendered = renderTemplate(await readFile(sourcePath, "utf8"), vars);
      const renderedTargetPath = targetPath.replace(/\.template$/, "");
      if (!options.force && (await exists(renderedTargetPath))) {
        throw new Error(`Target file exists. Re-run with --force to overwrite: ${renderedTargetPath}`);
      }
      await writeFile(renderedTargetPath, rendered, "utf8");
      continue;
    }

    if (!options.force && (await exists(targetPath))) {
      throw new Error(`Target file exists. Re-run with --force to overwrite: ${targetPath}`);
    }
    await cp(sourcePath, targetPath, { force: options.force });
  }
}

export function renderTemplate(input: string, vars: Record<string, string>) {
  return input.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, key: string) => vars[key] ?? "");
}
