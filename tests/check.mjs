// Checks the seven skills: node tests/check.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const names = ["anti-vibecoding", "native-ui", "ui-animations", "ui-layout", "ui-typography", "ui-visuals", "ux-flows"];
const problems = [];
const check = (ok, message) => ok || problems.push(message);

check(readdirSync(join(root, "skills")).sort().join() === names.join(), "skills/ does not hold exactly the seven skills");

// The same file in several skills, because each skill works on its own.
const shared = {
  "workflow.md": names,
  "fonts.md": ["anti-vibecoding", "ui-typography"],
  "patterns.md": ["anti-vibecoding", "ux-flows"],
  "shortcuts.md": ["anti-vibecoding", "native-ui"],
};
for (const [file, owners] of Object.entries(shared)) {
  const first = read(`skills/${owners[0]}/references/${file}`);
  for (const o of owners) check(read(`skills/${o}/references/${file}`) === first, `${o}/references/${file} differs from ${owners[0]}`);
}

const ids = new Set();
let total = 0;
for (const name of names) {
  const dir = `skills/${name}`;
  const skill = read(`${dir}/SKILL.md`);
  check(skill.startsWith(`---\nname: ${name}\n`), `${name}: name differs from its folder`);
  const description = skill.match(/^description: (.*)$/m)?.[1] ?? "";
  check(description.length > 60 && description.length <= 1024 && !/: |[<>]/.test(description), `${name}: description`);
  for (const rule of ["Propose a numbered list and wait. Never edit before the person picks", "Always show before and after"])
    check(skill.includes(rule), `${name}: missing rule “${rule}”`);
  check(read("README.md").includes(`skills/${name}/SKILL.md`), `${name}: not in README`);
  check(read(`${dir}/agents/openai.yaml`).includes(`$${name} `), `${name}: openai.yaml names another skill`);

  const files = ["SKILL.md", ...readdirSync(join(root, dir, "references")).map((f) => `references/${f}`)];
  const linked = new Set();
  for (const f of files)
    for (const [, to] of read(`${dir}/${f}`).matchAll(/\]\((?!https?:)([^)#]+)[^)]*\)/g)) {
      const target = join(dirname(f), to);
      linked.add(target);
      check(existsSync(join(root, dir, target)), `${name}/${f}: broken link ${to}`);
    }
  for (const f of files.slice(1)) check(linked.has(f), `${name}/${f}: nothing links to it`);

  for (const line of read(`${dir}/references/checklist.md`).split("\n")) {
    const row = line.match(/^\| ([A-Z]\d{2}) \| (\w+) \| (.+) \| (.+) \|$/);
    if (!row) continue;
    total++;
    check(!ids.has(row[1]), `${row[1]} is used twice`);
    ids.add(row[1]);
    check(["Fix", "Call"].includes(row[2]), `${row[1]}: kind ${row[2]}`);
  }
}

// The scan has to find the planted signs and stay quiet on a page with deliberate choices.
const scan = (folder) => {
  const out = execFileSync("bash", [join(root, "skills/anti-vibecoding/scripts/scan.sh"), join(root, folder)], { encoding: "utf8" });
  return [...out.matchAll(/^\[(\w+)\]/gm)].map((m) => m[1]);
};
const planted = ["A01", "A02", "A05", "A06", "A08", "A13", "A14", "A15", "A16", "A18", "A18b", "A21", "A23", "A25", "A27", "A30", "A31", "A33", "A35", "A44", "A45", "A49", "A57", "A62", "A63"];
const found = scan("tests/fixtures/generic/src");
for (const id of planted) check(found.includes(id), `scan misses ${id} on the generic page`);
for (const id of [...found, ...planted]) check(ids.has(id.slice(0, 3)), `scan uses unknown id ${id}`);
const quiet = scan("tests/fixtures/deliberate/src");
const allowed = ["A16", "A18", "A57"];
for (const id of quiet) check(allowed.includes(id), `scan reports ${id} on the deliberate page`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`OK: 7 skills, ${total} checklist rows, ${planted.length} planted signs found, ${quiet.length} places to look at on the deliberate page.`);
