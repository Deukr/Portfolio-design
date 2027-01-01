// Titles, descriptions and sharing images of the site pages.
import type { Metadata } from "next";

/** The live site. Makes the addresses of sharing images absolute (`metadataBase`). */
export const siteUrl = "https://portfolio-design-mu-two.vercel.app";

export const siteTitle = "Digital Specialist Portfolio";
const siteDescription = "Connecting creativity, technology and people.";

interface SharingImage {
  url: string;
  width: number;
  height: number;
}

const defaultImage: SharingImage = { url: "/og-default.jpg", width: 1200, height: 630 };

/**
 * The metadata of one page. Next.js replaces `openGraph` as a whole instead of merging it,
 * so every page gets its title, description and image together.
 */
export function pageMetadata({
  title,
  description = siteDescription,
  image = defaultImage,
}: {
  title: string;
  description?: string;
  image?: SharingImage;
}): Metadata {
  return { title, description, openGraph: { title, description, images: [image] } };
}
