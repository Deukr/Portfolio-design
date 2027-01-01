// Reads the Work cases from Keystatic. Server only. Its readers of published cases never
// return a draft; drafts are read only by the Preview mode (preview.ts).
import path from "node:path";
import { createReader, type Entry } from "@keystatic/core/reader";
import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import config from "../../keystatic.config";
import type { ProjectCategoryId } from "@/components/ProjectFolder";
import { categories } from "./categories";

export interface CaseImage {
  src: string;
  width: number;
  height: number;
}

export interface WorkSummary {
  slug: string;
  title: string;
  category: ProjectCategoryId;
  role: string;
  year: number;
  tags: string[];
  summary: string;
  cover: CaseImage;
}

export interface WorkCase extends WorkSummary {
  coverAlt: string;
  /** The "Sharing image" of the admin. */
  ogImage: CaseImage | null;
  /** The case text, ready for `Markdoc.renderers.react`. */
  content: RenderableTreeNode;
}

const reader = createReader(process.cwd(), config);

// In `npm run dev` an edit saved in the admin appears after a reload or two.
function cacheContent() {
  if (process.env.NODE_ENV === "development") cacheLife({ revalidate: 1 });
  else cacheLife("max");
}

type ReadImage = (src: string) => Promise<CaseImage>;

/** The real size of an image file in `public/`, so `next/image` keeps its proportions. */
export async function readLocalImage(src: string): Promise<CaseImage> {
  const file = path.join(process.cwd(), "public", decodeURI(src));
  // `autoOrient` is the size after the rotation stored in the file is applied.
  const { autoOrient } = await sharp(file).metadata();
  return { src, width: autoOrient.width, height: autoOrient.height };
}

async function toSummary(
  slug: string,
  entry: {
    title: string;
    category: string;
    role: string;
    year: number | null;
    tags: readonly string[];
    summary: string;
    cover: string | null;
  },
  readImage: ReadImage,
): Promise<WorkSummary> {
  // The admin requires both, so a missing one is a broken file: stop the build with its name.
  if (!entry.cover || entry.year === null) {
    throw new Error(`Work case "${slug}" has no cover or year.`);
  }
  const category = categories.find(({ id }) => id === entry.category);
  if (!category) throw new Error(`Work case "${slug}" has no design category.`);
  return {
    slug,
    title: entry.title,
    category: category.id,
    role: entry.role,
    year: entry.year,
    tags: entry.tags.filter(Boolean),
    summary: entry.summary,
    cover: await readImage(entry.cover),
  };
}

/** All published cases, sorted by `order`. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache";
  cacheContent();

  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));
  return Promise.all(published.map(({ slug, entry }) => toSummary(slug, entry, readLocalImage)));
}

// Markdoc calls a component only when its name starts with a capital letter (see CaseText).
const markdocConfig: Config = {
  nodes: {
    document: { render: "Body" },
    heading: {
      attributes: { level: { type: Number, required: true } },
      transform(node, options) {
        return new Markdoc.Tag("Heading", node.attributes, node.transformChildren(options));
      },
    },
    paragraph: { render: "Paragraph" },
    list: {
      attributes: { ordered: { type: Boolean } },
      transform(node, options) {
        return new Markdoc.Tag("List", node.attributes, node.transformChildren(options));
      },
    },
    link: { render: "TextLink", attributes: { href: { type: String }, title: { type: String } } },
    blockquote: { render: "Quote" },
    hr: { render: "Divider" },
    fence: {
      attributes: { content: { type: String } },
      transform(node) {
        return new Markdoc.Tag("CodeBlock", {}, [node.attributes.content]);
      },
    },
    table: { render: "Table" },
    image: {
      render: "CaseImage",
      attributes: {
        src: { type: String, required: true },
        alt: { type: String },
        title: { type: String },
        width: { type: Number },
        height: { type: Number },
      },
    },
  },
  // The blocks of the admin (keystatic.config.ts).
  tags: {
    "image-gallery": {
      render: "ImageGallery",
      selfClosing: true,
      attributes: {
        title: { type: String },
        description: { type: String },
        columns: { type: String },
        galleryWidth: { type: String },
        ratio: { type: String },
        images: { type: Array },
      },
    },
    "image-with-text": {
      render: "ImageWithText",
      attributes: {
        image: { type: String },
        alt: { type: String },
        title: { type: String },
        imagePosition: { type: String },
        viewMode: { type: String },
        designWidth: { type: Number },
        src: { type: String },
        width: { type: Number },
        height: { type: Number },
      },
    },
  },
};

/** An image of the gallery block, as it is written in the case file. */
interface StoredGalleryImage {
  image: string;
  alt?: string;
  caption?: string;
  wholeImage?: boolean;
  viewMode?: string;
  designWidth?: number;
}

/** Adds the file sizes to every picture of the text. */
async function addImageSizes(node: Node, readImage: ReadImage) {
  if (node.type === "image") {
    Object.assign(node.attributes, await readImage(node.attributes.src));
  } else if (node.tag === "image-gallery") {
    const stored: StoredGalleryImage[] = node.attributes.images ?? [];
    node.attributes.images = await Promise.all(
      stored
        .filter(({ image }) => image)
        .map(async ({ image, ...rest }) => ({ ...rest, ...(await readImage(image)) })),
    );
  } else if (node.tag === "image-with-text" && node.attributes.image) {
    Object.assign(node.attributes, await readImage(node.attributes.image));
  }
}

async function renderContent(node: Node, readImage: ReadImage): Promise<RenderableTreeNode> {
  await Promise.all([...node.walk()].map((child) => addImageSizes(child, readImage)));
  // Plain objects, so the result of the cached function can be stored.
  return JSON.parse(JSON.stringify(Markdoc.transform(node, markdocConfig)));
}

type WorkEntry = Entry<(typeof config)["collections"]["work"]>;

/** A case with its text and pictures, read through `readImage`. */
export async function buildCase(slug: string, entry: WorkEntry, readImage: ReadImage): Promise<WorkCase> {
  const { node } = await entry.content();
  return {
    ...(await toSummary(slug, entry, readImage)),
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage ? await readImage(entry.ogImage) : null,
    content: await renderContent(node, readImage),
  };
}

/** One published case with its text, or `null` for a draft or an unknown address. */
export async function getPublishedCase(slug: string): Promise<WorkCase | null> {
  "use cache";
  cacheContent();

  // Only an address the admin can create is looked up on disk.
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;

  return buildCase(slug, entry, readLocalImage);
}
