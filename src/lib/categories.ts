// The four design directions. Used by the home page folders, the Projects page and Keystatic.
import type { FolderCardTone } from "@/components/FolderCard";
import type { ProjectCategoryId } from "@/components/ProjectFolder";

export const categories: {
  id: ProjectCategoryId;
  title: string;
  /** The name on the Projects tabs below `md`. */
  shortTitle: string;
  description: string;
  tone: FolderCardTone;
}[] = [
  {
    id: "print",
    title: "Print Design",
    shortTitle: "Print",
    description: "Flyers, editorial layouts and multilingual visual materials.",
    tone: "accent",
  },
  {
    id: "ui-ux",
    title: "UI/UX & Web Design",
    shortTitle: "UI/UX",
    description: "Website design, mobile interfaces and digital experiences.",
    tone: "tint",
  },
  {
    id: "social-media",
    title: "Social Media Design",
    shortTitle: "Social",
    description: "Visual storytelling and social content.",
    tone: "deep",
  },
  {
    id: "ai-content",
    title: "AI & Content Creation",
    shortTitle: "AI",
    description: "AI visuals, music and educational content.",
    tone: "soft",
  },
];

/** The address of the Projects page with one category open. */
export const categoryHref = (id: ProjectCategoryId) => `/work?category=${id}`;
