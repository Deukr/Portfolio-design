"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import type { GalleryImage } from "./ImageGallery";
import styles from "./ImageLightbox.module.css";

export interface ImageLightboxProps {
  open: boolean;
  /** Heading of the dialog. */
  title: string;
  images: GalleryImage[];
  /** Position of the shown image, from 0. */
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/**
 * The large view of a set of images, built on `Dialog`.
 * See the Docs page for keyboard controls and view modes.
 */
export function ImageLightbox({ open, title, images, index, onIndexChange, onClose }: ImageLightboxProps) {
  const [actualSize, setActualSize] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const image = images[index];
  const many = images.length > 1;

  // Every image and view mode starts from the top left corner.
  useEffect(() => {
    viewport.current?.scrollTo(0, 0);
  }, [index, actualSize, open]);

  // On the window: the arrows work wherever the focus is inside the modal dialog.
  useEffect(() => {
    if (!open || !many) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      // A focused image that is wider than the view is scrolled by the arrows instead.
      const box = viewport.current;
      if (box && document.activeElement === box && box.scrollWidth > box.clientWidth) return;
      event.preventDefault();
      const step = event.key === "ArrowLeft" ? -1 : 1;
      onIndexChange((index + step + images.length) % images.length);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, many, index, images.length, onIndexChange]);

  const move = (step: number) => onIndexChange((index + step + images.length) % images.length);

  return (
    <Dialog
      size="wide"
      open={open}
      title={title}
      onClose={() => {
        setActualSize(false);
        onClose();
      }}
    >
      {open && image && (
        <div className={`${styles.layout} flex flex-col gap-3`}>
          <div className={`${styles.controls} flex flex-wrap items-center gap-3`}>
            {many && (
              <>
                <Button variant="secondary" compactOnMobile onClick={() => move(-1)}>
                  Previous
                </Button>
                <Button variant="secondary" compactOnMobile onClick={() => move(1)}>
                  Next
                </Button>
              </>
            )}
            <p aria-live="polite" className="text-caption text-muted">
              {index + 1} of {images.length}
              {/* Read out together with the number after a change of the image. */}
              <span className="sr-only">: {image.alt}</span>
            </p>
            <div className={`${styles.mode} ml-auto`}>
              <Button variant="secondary" compactOnMobile onClick={() => setActualSize(!actualSize)}>
                {actualSize ? "Fit to window" : "Actual size"}
              </Button>
            </div>
          </div>

          <div
            ref={viewport}
            // Focusable, so a long image can be scrolled with the keyboard.
            tabIndex={0}
            role="group"
            aria-label="Image view"
            className={`${styles.viewport} flex overflow-auto overscroll-contain rounded-control border border-line bg-accent-soft outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent`}
          >
            {/* unoptimized: the original file is shown, so small details stay sharp. */}
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              loading="eager"
              className={actualSize ? "m-auto h-auto max-w-none shrink-0" : "m-auto max-h-full max-w-full object-contain"}
            />
          </div>

          {image.caption && <p className={`${styles.caption} text-caption text-muted`}>{image.caption}</p>}
        </div>
      )}
    </Dialog>
  );
}
