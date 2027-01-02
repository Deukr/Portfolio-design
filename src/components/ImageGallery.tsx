"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { isPreviewImage } from "@/lib/preview-path";
import { ImageLightbox } from "./ImageLightbox";

/** How an image opens in the large view. `auto` judges by the size of the file. */
export type ViewMode = "auto" | "window" | "width" | "device" | "actual";

export interface GalleryImage {
  src: string;
  /** Size of the file in pixels. */
  width: number;
  height: number;
  alt: string;
  /** Shown under the preview and in the large view. */
  caption?: string;
  /** The preview shows the whole picture instead of filling the frame. */
  wholeImage?: boolean;
  /** The first view in the large view. It does not change the preview. */
  viewMode?: ViewMode;
  /** Width of the design in CSS pixels, for the Device size view. */
  designWidth?: number;
}

export interface ImageGalleryProps {
  title?: string;
  description?: string;
  images: GalleryImage[];
  /** Columns from the `lg` breakpoint. */
  columns?: 2 | 3 | 4;
  /** Width from the `md` breakpoint: 100%, 75% or 50%, centered. Below `md` it is full. */
  width?: "full" | "medium" | "compact";
  /** Proportions of the preview frames. */
  ratio?: "cover" | "portrait" | "illustration";
}

const widths = { full: "", medium: "md:w-3/4", compact: "md:w-1/2" };
const columnClasses = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };
const ratios = {
  cover: "aspect-cover",
  portrait: "aspect-portrait",
  illustration: "aspect-illustration",
};

/** The frame of a preview that opens the large view. Also used by `ImageWithText`. */
export const previewButton =
  "group relative block w-full cursor-zoom-in overflow-hidden rounded-control border border-line bg-accent-soft " +
  "outline-offset-4 motion-safe:transition-feedback hover:border-accent active:border-accent-hover " +
  "focus-visible:border-accent focus-visible:outline-3 focus-visible:outline-accent";

/** The zoom mark in the corner of a preview, shown on hover and focus. */
export function ZoomBadge() {
  return (
    <span
      aria-hidden="true"
      className={
        "absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-full " +
        "border border-line bg-surface text-accent opacity-0 motion-safe:transition-opacity " +
        "group-hover:opacity-100 group-focus-visible:opacity-100"
      }
    >
      <ZoomIcon />
    </span>
  );
}

function ZoomIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="size-4"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4M11 8v6M8 11h6" />
    </svg>
  );
}

/**
 * A grid of image previews. A preview opens the large view (`ImageLightbox`).
 * See the Docs page for layout, tokens and accessibility.
 */
export function ImageGallery({
  title,
  description,
  images,
  columns = 3,
  width = "full",
  ratio = "cover",
}: ImageGalleryProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const titleId = useId();

  if (images.length === 0) return null;

  // Tall pictures can stand in two columns on a phone that is wide enough for them.
  const vertical = ratio === "portrait" || images.every((image) => image.height > image.width);

  return (
    <section
      aria-labelledby={title ? titleId : undefined}
      className={`@container mx-auto flex w-full flex-col gap-4 ${widths[width]}`}
    >
      {title && (
        <h2 id={titleId} className="font-display text-heading">
          {title}
        </h2>
      )}
      {description && <p className="text-body text-muted">{description}</p>}

      <ul
        className={`grid grid-cols-1 items-start gap-4 sm:grid-cols-2 ${columnClasses[columns]} ${
          vertical ? "max-sm:@xs:grid-cols-2" : ""
        }`}
      >
        {images.map((image, position) => (
          <li key={`${image.src}-${position}`}>
            <figure className="flex flex-col gap-2">
              <button
                type="button"
                aria-haspopup="dialog"
                // The picture is the content of the button, so its alt is a part of the name.
                aria-label={`View larger: ${image.alt}`}
                onClick={() => {
                  setIndex(position);
                  setOpen(true);
                }}
                className={`${previewButton} ${ratios[ratio]}`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  unoptimized={isPreviewImage(image.src)}
                  sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
                  className={image.wholeImage ? "object-contain" : "object-cover object-top"}
                />
                <ZoomBadge />
              </button>
              {image.caption && (
                <figcaption className="text-caption text-muted">{image.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <ImageLightbox
        open={open}
        title={title}
        images={images}
        index={index}
        onIndexChange={setIndex}
        onClose={() => setOpen(false)}
      />
    </section>
  );
}
