import Image from "next/image";
import type { ReactNode } from "react";

export interface ImageWithTextProps {
  /** The picture and its size in pixels. Without it only the text is shown. */
  image?: { src: string; width: number; height: number };
  alt: string;
  title?: string;
  /** Side of the image from the `md` breakpoint. Below it the image is on top. */
  imagePosition?: "left" | "right";
  /** Formatted text: paragraphs, lists, links. */
  children?: ReactNode;
}

/**
 * An image and text in two columns. The image is never cropped.
 * See the Docs page for layout and tokens.
 */
export function ImageWithText({ image, alt, title, imagePosition = "left", children }: ImageWithTextProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
      {image && (
        <Image
          src={image.src}
          alt={alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) 588px, (min-width: 768px) 50vw, 100vw"
          className={`h-auto w-full rounded-control ${imagePosition === "right" ? "md:order-last" : ""}`}
        />
      )}
      <div className="flex min-w-0 flex-col gap-4 break-words text-body text-muted">
        {title && <h2 className="font-display text-heading text-text">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
