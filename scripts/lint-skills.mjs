#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const errors = [];
let checked = 0;

const skillsDir = path.join(root, "skills");
const skillEntries = await readdir(skillsDir, { withFileTypes: true }).catch(
  () => [],
);

for (const entry of skillEntries.sort((a, b) => a.name.localeCompare(b.name))) {
  if (!entry.isDirectory()) continue;
  const file = path.join(skillsDir, entry.name, "SKILL.md");
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch {
    errors.push(`${entry.name}: missing SKILL.md`);
    continue;
  }
  checked += 1;
  validate(file, text, entry.name, true);
}

const rolesDir = path.join(root, "roles");
const roleEntries = await readdir(rolesDir, { withFileTypes: true }).catch(
  () => [],
);
for (const entry of roleEntries.sort((a, b) => a.name.localeCompare(b.name))) {
  if (!entry.isFile() || !entry.name.endsWith(".md")) continue;
  const file = path.join(rolesDir, entry.name);
  const text = await readFile(file, "utf8");
  checked += 1;
  validate(file, text, entry.name.replace(/\.md$/, ""), false);
}

if (!checked) errors.push("No skills or roles found. Run from the pack root.");

if (errors.length) {
  console.error(`lint:skills found ${errors.length} issue(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exitCode = 1;
} else {
  console.log(`lint:skills OK (${checked} files checked)`);
}

function validate(file, text, expectedName, requireSkillSections) {
  const relative = path.relative(root, file).replaceAll("\\", "/");
  if (!text.startsWith("---\n")) {
    errors.push(`${relative}: missing YAML frontmatter`);
    return;
  }
  const end = text.indexOf("\n---", 4);
  if (end === -1) {
    errors.push(`${relative}: unterminated frontmatter`);
    return;
  }
  const frontmatter = text.slice(4, end);
  const name = /^name:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim();
  const description = /^description:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim();
  if (name !== expectedName) {
    errors.push(`${relative}: name "${name ?? ""}" does not match "${expectedName}"`);
  }
  if (!description) {
    errors.push(`${relative}: missing description`);
  } else {
    if (description.length < 40) {
      errors.push(`${relative}: description is too short (${description.length} chars)`);
    }
    if (description.length > 1024) {
      errors.push(`${relative}: description is too long (${description.length} chars)`);
    }
    if (requireSkillSections && !/^use when\b/i.test(description)) {
      errors.push(`${relative}: description should start with "Use when"`);
    }
  }
  const body = text.slice(end + 4);
  if (requireSkillSections) {
    const headings = body.match(/^##\s+.+$/gm) ?? [];
    if (headings.length < 4) {
      errors.push(`${relative}: expected at least 4 level-2 sections`);
    }
    if (body.trim().length < 2000) {
      errors.push(`${relative}: body is too short to be operational (${body.trim().length} chars)`);
    }
    if (!/^##\s+.*(safety|boundar|guardrail|do not)/im.test(body)) {
      errors.push(`${relative}: missing a safety or boundaries section`);
    }
    if (!/^##\s+.*(output|deliverable|report)/im.test(body)) {
      errors.push(`${relative}: missing an output or deliverable section`);
    }
  }
  if (/\bTODO\b|\bTBD\b/.test(text)) {
    errors.push(`${relative}: contains TODO/TBD`);
  }
}
