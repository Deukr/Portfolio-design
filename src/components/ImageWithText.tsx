"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { isPreviewImage } from "@/lib/preview-path";
import { previewButton, ZoomBadge, type ViewMode } from "./ImageGallery";
import { ImageLightbox } from "./ImageLightbox";

export interface ImageWithTextProps {
  /** The picture and its size in pixels. Without it only the text is shown. */
  image?: { src: string; width: number; height: number };
  alt: string;
  title?: string;
  /** Side of the image from the `md` breakpoint. Below it the image is on top. */
  imagePosition?: "left" | "right";
  /** The first view of the image in the large view. */
  viewMode?: ViewMode;
  /** Width of the design in CSS pixels, for the Device size view. */
  designWidth?: number;
  /** Formatted text: paragraphs, lists, links. */
  children?: ReactNode;
}

/**
 * An image and text in two columns. The image is never cropped and opens the large view.
 * See the Docs page for layout and tokens.
 */
export function ImageWithText({
  image,
  alt,
  title,
  imagePosition = "left",
  viewMode,
  designWidth,
  children,
}: ImageWithTextProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
      {image && (
        <div className={imagePosition === "right" ? "md:order-last" : undefined}>
          <button
            type="button"
            aria-haspopup="dialog"
            // The picture is the content of the button, so its alt is a part of the name.
            aria-label={`View larger: ${alt}`}
            onClick={() => setOpen(true)}
            className={previewButton}
          >
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              sizes="(min-width: 1280px) 588px, (min-width: 768px) 50vw, 100vw"
              unoptimized={isPreviewImage(image.src)}
              className="h-auto w-full"
            />
            <ZoomBadge />
          </button>
          <ImageLightbox
            open={open}
            title={title}
            images={[{ ...image, alt, viewMode, designWidth }]}
            index={0}
            onIndexChange={() => {}}
            onClose={() => setOpen(false)}
          />
        </div>
      )}
      <div className="flex min-w-0 flex-col gap-4 break-words text-body text-muted">
        {title && <h2 className="font-display text-heading text-text">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
