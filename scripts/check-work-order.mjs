// Stops the build when two Work cases have the same order number:
// the Keystatic admin cannot compare one case with the others.
import { existsSync, readdirSync, readFileSync } from "node:fs";

// Each case is a folder: src/content/work/<slug>/index.mdoc.
const directory = new URL("../src/content/work/", import.meta.url);
const files = existsSync(directory)
  ? readdirSync(directory)
      .map((slug) => `${slug}/index.mdoc`)
      .filter((file) => existsSync(new URL(file, directory)))
  : [];
const seen = new Map();
let failed = false;

for (const file of files) {
  const text = readFileSync(new URL(file, directory), "utf8");
  const frontmatter = text.split(/^---\s*$/m)[1] ?? "";
  const order = frontmatter.match(/^order:\s*(-?\d+)\s*$/m)?.[1];
  if (order === undefined) {
    console.error(`src/content/work/${file} has no order number.`);
    failed = true;
  } else if (seen.has(order)) {
    console.error(`Order ${order} is used twice: ${seen.get(order)} and ${file}.`);
    failed = true;
  } else {
    seen.set(order, file);
  }
}

if (failed) process.exit(1);
