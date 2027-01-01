import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import React, { type ReactNode } from "react";
import { ImageGallery, type ImageGalleryProps } from "@/components/ImageGallery";
import { ImageWithText, type ImageWithTextProps } from "@/components/ImageWithText";
import { isPreviewImage } from "@/lib/preview-path";
import { siteUrl } from "@/lib/seo";

type Children = { children?: ReactNode };

type GalleryBlock = Pick<ImageGalleryProps, "title" | "description" | "ratio" | "images"> & {
  columns?: string;
  galleryWidth?: ImageGalleryProps["width"];
};

type ImageWithTextBlock = Children & {
  src?: string;
  width?: number;
  height?: number;
  alt?: string;
  title?: string;
  imagePosition?: ImageWithTextProps["imagePosition"];
  viewMode?: ImageWithTextProps["viewMode"];
  designWidth?: number;
};

/** A web address of another site. Paths, anchors, `mailto:` and full addresses of this site are not. */
function isExternal(href = "") {
  if (!/^(https?:)?\/\//i.test(href) || !URL.canParse(href, siteUrl)) return false;
  return new URL(href, siteUrl).host !== new URL(siteUrl).host;
}

const components = {
  // Blocks of the admin. Unknown settings fall back to the defaults of the components.
  ImageGallery: ({ title, description, columns, galleryWidth, ratio, images }: GalleryBlock) => (
    <ImageGallery
      title={title}
      description={description}
      columns={columns ? (Number(columns) as ImageGalleryProps["columns"]) : undefined}
      width={galleryWidth}
      ratio={ratio}
      images={images}
    />
  ),
  ImageWithText: ({ src, width, height, alt = "", title, imagePosition, viewMode, designWidth, children }: ImageWithTextBlock) => (
    <ImageWithText
      image={src && width && height ? { src, width, height } : undefined}
      alt={alt}
      title={title}
      imagePosition={imagePosition}
      viewMode={viewMode}
      designWidth={designWidth}
    >
      {children}
    </ImageWithText>
  ),
  Body: ({ children }: Children) => <div className="flex flex-col gap-4 break-words">{children}</div>,
  // The page already has its h1, so a level 1 heading of the text becomes an h2.
  Heading: ({ level, children }: Children & { level: number }) =>
    level <= 2 ? (
      <h2 className="mt-4 font-display text-heading">{children}</h2>
    ) : (
      <h3 className="mt-2 font-display text-card-title">{children}</h3>
    ),
  Paragraph: ({ children }: Children) => <p className="text-body text-muted">{children}</p>,
  List: ({ ordered, children }: Children & { ordered?: boolean }) => {
    const Tag = ordered ? "ol" : "ul";
    return (
      <Tag className={`flex flex-col gap-2 pl-6 text-body text-muted ${ordered ? "list-decimal" : "list-disc"}`}>
        {children}
      </Tag>
    );
  },
  TextLink: ({ href, title, children }: Children & { href?: string; title?: string }) => (
    <a
      href={href}
      title={title}
      // Another site opens in a new tab, so the case stays open.
      {...(isExternal(href) && { target: "_blank", rel: "noopener noreferrer" })}
      className="rounded-control text-accent underline outline-offset-4 hover:text-accent-hover focus-visible:outline-3 focus-visible:outline-accent"
    >
      {children}
    </a>
  ),
  Quote: ({ children }: Children) => (
    <blockquote className="border-l-2 border-accent pl-4">{children}</blockquote>
  ),
  Divider: () => <hr className="border-line" />,
  CodeBlock: ({ children }: Children) => (
    <pre className="overflow-x-auto rounded-card border border-line bg-surface p-4 text-caption">
      <code>{children}</code>
    </pre>
  ),
  Table: ({ children }: Children) => (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-body text-muted">{children}</table>
    </div>
  ),
  // The whole picture, never cropped: it shrinks to the column and keeps its proportions.
  CaseImage: ({ src, alt = "", title, width, height }: {
    src: string;
    alt?: string;
    title?: string;
    width: number;
    height: number;
  }) => (
    <Image
      src={src}
      alt={alt}
      title={title}
      width={width}
      height={height}
      sizes="(min-width: 1280px) 1168px, 100vw"
      unoptimized={isPreviewImage(src)}
      className="block h-auto w-full rounded-control"
    />
  ),
};

/** The text of a case: the blocks in the same order as in the admin. */
export function CaseText({ content }: { content: RenderableTreeNode }) {
  return Markdoc.renderers.react(content, React, { components });
}
