import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import { RevealWords } from "@/components/animations/RevealWords";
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

/** A plain text heading rises word by word; one with links or marks moves as a whole. */
function heading(Tag: "h2" | "h3", className: string, children: ReactNode) {
  const parts = React.Children.toArray(children);
  const plain = parts.every((part) => typeof part === "string");
  return (
    <Tag data-reveal={plain ? "title" : "rise"} className={className}>
      {plain ? <RevealWords text={parts.join("")} /> : children}
    </Tag>
  );
}

/** A web address of another site. Paths, anchors, `mailto:` and full addresses of this site are not. */
function isExternal(href = "") {
  if (!/^(https?:)?\/\//i.test(href) || !URL.canParse(href, siteUrl)) return false;
  return new URL(href, siteUrl).host !== new URL(siteUrl).host;
}

const components = {
  // Blocks of the admin. Unknown settings fall back to the defaults of the components.
  ImageGallery: ({ title, description, columns, galleryWidth, ratio, images }: GalleryBlock) => (
    // One block: the pictures of a case do not move one by one.
    <div data-reveal="fade">
      <ImageGallery
        title={title}
        description={description}
        columns={columns ? (Number(columns) as ImageGalleryProps["columns"]) : undefined}
        width={galleryWidth}
        ratio={ratio}
        images={images}
      />
    </div>
  ),
  ImageWithText: ({ src, width, height, alt = "", title, imagePosition, viewMode, designWidth, children }: ImageWithTextBlock) => (
    <div data-reveal="fade">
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
    </div>
  ),
  Body: ({ children }: Children) => <div className="flex flex-col gap-4 break-words">{children}</div>,
  // The page already has its h1, so a level 1 heading of the text becomes an h2.
  Heading: ({ level, children }: Children & { level: number }) =>
    level <= 2
      ? heading("h2", "mt-4 font-display text-heading", children)
      : heading("h3", "mt-2 font-display text-card-title", children),
  Paragraph: ({ children }: Children) => <p data-reveal="rise" className="text-body text-muted">{children}</p>,
  List: ({ ordered, children }: Children & { ordered?: boolean }) => {
    const Tag = ordered ? "ol" : "ul";
    return (
      <Tag data-reveal="rise" className={`flex flex-col gap-2 pl-6 text-body text-muted ${ordered ? "list-decimal" : "list-disc"}`}>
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
      className="rounded-control text-accent underline outline-offset-4 hover:text-accent-hover active:text-text motion-safe:transition-feedback focus-visible:outline-3 focus-visible:outline-accent"
    >
      {children}
    </a>
  ),
  Quote: ({ children }: Children) => (
    <blockquote data-reveal="rise" className="border-l-2 border-accent pl-4">{children}</blockquote>
  ),
  Divider: () => <hr className="border-line" />,
  CodeBlock: ({ children }: Children) => (
    <pre data-reveal="rise" className="overflow-x-auto rounded-card border border-line bg-surface p-4 text-caption">
      <code>{children}</code>
    </pre>
  ),
  Table: ({ children }: Children) => (
    <div data-reveal="rise" className="overflow-x-auto">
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
      data-reveal="fade"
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
