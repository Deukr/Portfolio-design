// The addresses of the published Work cases, read at build time for src/proxy.ts.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export function publishedWorkSlugs(): string[] {
  const directory = path.join(process.cwd(), "src/content/work");
  if (!existsSync(directory)) return [];
  return readdirSync(directory).filter((slug) => {
    const file = path.join(directory, slug, "index.mdoc");
    if (!existsSync(file)) return false;
    const frontmatter = readFileSync(file, "utf8").split(/^---\s*$/m)[1] ?? "";
    return !/^draft:\s*true\s*$/m.test(frontmatter);
  });
}
