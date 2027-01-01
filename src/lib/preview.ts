// The case of the Preview mode: read from GitHub, never cached. Server only.
// Check `canPreview` before calling anything here.
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import sharp from "sharp";
import config from "../../keystatic.config";
import { repo, storage } from "../../keystatic.storage";
import { previewMedia } from "./preview-path";
import { buildCase, readLocalImage, type CaseImage, type WorkCase } from "./work";

// All work happens in main; a draft is a case with the `draft` flag.
const branch = "main";

/** The bytes of a file of the repository, or `null` when there is none. */
export async function readRepoFile(file: string, token: string): Promise<Buffer | null> {
  const address = file.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(
    `https://api.github.com/repos/${repo}/contents/${address}?ref=${branch}`,
    {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw+json" },
      cache: "no-store",
    },
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${file}.`);
  return Buffer.from(await response.arrayBuffer());
}

async function readRepoImage(src: string, token: string): Promise<CaseImage> {
  const bytes = await readRepoFile(`public${decodeURI(src)}`, token);
  if (!bytes) throw new Error(`There is no image ${src} in the repository.`);
  const { autoOrient } = await sharp(bytes).metadata();
  return { src: `${previewMedia}${src}`, width: autoOrient.width, height: autoOrient.height };
}

/** One case, draft or published, as it is saved now; `null` for an unknown address. */
export async function getPreviewCase(slug: string, token = ""): Promise<WorkCase | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;

  // `npm run dev` with local storage: the files on disk are the current content.
  const fromGitHub = storage.kind === "github";
  const reader = fromGitHub
    ? createGitHubReader(config, { repo, ref: branch, token })
    : createReader(process.cwd(), config);
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;

  return buildCase(
    slug,
    entry,
    fromGitHub ? (src) => readRepoImage(src, token) : readLocalImage,
  );
}
