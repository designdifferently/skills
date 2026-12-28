// Local, dependency-free samples. No app access or network requests.
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const arg = process.argv[2] ?? "64";
if (process.argv.length > 3 || !/^[1-9]\d{0,4}$/.test(arg) || Number(arg) > 10000) {
  console.error("Usage: node fixtures.mjs [character limit from 1 to 10000]");
  process.exit(1);
}

const limit = Number(arg);
const root = await mkdtemp(join(tmpdir(), "dd-ui-"));
const text = {
  baseline: "Mira",
  empty: "",
  spaces: "   ",
  padded: "  Mira  ",
  name: "Łucja O’Neill-Sato",
  single: "李",
  mixedDirection: "ليلى 42",
  punctuation: "A & B + 50%",
  composed: "Café",
  decomposed: "Cafe\u0301",
  emoji: "👩🏽‍💻",
  longName: "A".repeat(256),
  leadingZeros: "00123",
  decimals: ["1,25", "1.25"],
  boundary: [limit - 1, limit, limit + 1].map(n => "B".repeat(n)),
};

// Keep fixtures tiny. The two notes intentionally share a basename.
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  "base64",
);
const samples = [
  ["note.txt", "First note\n"],
  ["other/note.txt", "Replacement note\n"],
  ["empty.txt", ""],
  ["README", "No extension\n"],
  ["pixel.png", png],
  ["uppercase.PNG", png],
  ["table.csv", "name,value\nMira,1\n"],
  [`Łódź. ${"long name ".repeat(10)}v2.txt`, "Long filename\n"],
];

const files = [];
for (const [path, content] of samples) {
  const target = join(root, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content, { flag: "wx" });
  files.push({ path, bytes: Buffer.byteLength(content) });
}
await writeFile(join(root, "cases.json"), JSON.stringify({ limit, text, files }, null, 2) + "\n");
console.log(root);
