"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { GalleryImage, ViewMode } from "./ImageGallery";
import styles from "./ImageLightbox.module.css";

export interface ImageLightboxProps {
  open: boolean;
  /** Heading of the view. Without it the alt text of the shown image is the heading. */
  title?: string;
  images: GalleryImage[];
  /** Position of the shown image, from 0. */
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

type Mode = Exclude<ViewMode, "auto">;

// Widths of screens in CSS pixels. A screenshot is usually exported 1, 2 or 3 times larger.
const phones = [320, 360, 375, 390, 393, 402, 412, 414, 428, 430, 440];
const tablets = [744, 768, 800, 810, 820, 834, 1024];
const desktops = [1280, 1366, 1440, 1512, 1536, 1728, 1920];
const zoomStep = 1.25;

/** The width in CSS pixels, if the file is `width` of a listed screen at one of the densities. */
function screenWidth(width: number, screens: number[], densities: number[]) {
  const density = densities.find((value) => screens.includes(width / value));
  return density ? width / density : undefined;
}

/**
 * The view that suits an image, judged by its size alone, so older cases need no settings.
 * A page screenshot is long; everything else is shown whole. It is never Actual size.
 */
function autoMode({ width, height }: GalleryImage): Mode {
  const ratio = height / width;
  const phone = screenWidth(width, phones, [1, 2, 3]);
  const desktop = screenWidth(width, desktops, [1, 2]);
  const tablet = screenWidth(width, tablets, [1, 2]);
  const long = ratio >= 2 || (ratio >= 1.5 && Boolean(phone || desktop || tablet));

  if (!long) return "window";
  if (phone) return "device";
  if (desktop) return "width";
  // A tablet, or an unknown narrow screenshot that is not stretched either.
  return tablet || width < 1200 ? "device" : "width";
}

/** The first view of an image and the width of its design, if that is set or can be told. */
function startView(image: GalleryImage): { mode: Mode; device?: number } {
  const guess =
    screenWidth(image.width, phones, [1, 2, 3]) ??
    screenWidth(image.width, desktops, [1, 2]) ??
    screenWidth(image.width, tablets, [1, 2]);
  const chosen = image.viewMode && image.viewMode !== "auto" ? image.viewMode : undefined;
  const mode = chosen ?? autoMode(image);
  // Device size without a width to go by shows the file at its own width.
  const device = image.designWidth || guess || (mode === "device" ? image.width : undefined);
  return { mode, device };
}

const iconButton =
  "flex shrink-0 items-center justify-center rounded-control border border-transparent p-2 text-text " +
  "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent md:p-3 " +
  "motion-safe:transition-feedback not-aria-disabled:hover:bg-accent-soft not-aria-disabled:active:bg-line aria-disabled:cursor-not-allowed aria-disabled:text-muted";

function IconButton({
  label,
  disabled = false,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      className={iconButton}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        {children}
      </svg>
    </button>
  );
}

/**
 * A full screen viewer of a set of images, built on the native modal `<dialog>`.
 * See the Docs page for view modes, keyboard controls and accessibility.
 */
export function ImageLightbox({ open, title, images, index, onIndexChange, onClose }: ImageLightboxProps) {
  // `null`: the view that suits the image. A number: the scale chosen with the zoom buttons.
  const [choice, setChoice] = useState<Mode | number | null>(null);
  const [area, setArea] = useState({ width: 0, height: 0 });
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement | null>(null);
  const shown = useRef({ index, scale: 0 });
  const titleId = useId();
  const image = images[index];
  const many = images.length > 1;

  const measure = useCallback((node: HTMLDivElement | null) => {
    viewport.current = node;
    if (!node) return;
    // The content box leaves out the scrollbar, so a fitted image never scrolls sideways.
    const observer = new ResizeObserver(([entry]) =>
      setArea({ width: entry.contentRect.width, height: entry.contentRect.height }),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      element.showModal();
      element.querySelector<HTMLButtonElement>("[data-close]")?.focus();
    }
    if (!open && element.open) element.close();
  }, [open]);

  // The page behind does not scroll and stays where it was.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const move = useCallback(
    (step: number) => {
      setChoice(null);
      onIndexChange((index + step + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  // On the window: the arrows work wherever the focus is inside the modal dialog.
  useEffect(() => {
    if (!open || !many) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      // The arrows of a focused list of view modes choose a mode.
      if (event.target instanceof HTMLSelectElement) return;
      // A focused image that is wider than the view is scrolled by the arrows instead.
      const box = viewport.current;
      if (box && document.activeElement === box && box.scrollWidth > box.clientWidth) return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, many, move]);

  const start = image ? startView(image) : undefined;
  const ready = Boolean(image) && area.width > 0;
  // No mode enlarges an image above the size of its file.
  const fitWidth = ready ? Math.min(1, area.width / image.width) : 1;
  const fitWindow = ready ? Math.min(fitWidth, area.height / image.height) : 1;
  const scales: Record<Mode, number> = {
    width: fitWidth,
    window: fitWindow,
    actual: 1,
    device: ready && start?.device ? Math.min(fitWidth, start.device / image.width) : fitWidth,
  };
  const current = choice ?? start?.mode ?? "window";
  const scale = typeof current === "number" ? current : scales[current];

  // A new image starts from the top; a zoom keeps the same part of the image in view.
  useLayoutEffect(() => {
    const box = viewport.current;
    const before = shown.current;
    if (box) {
      if (before.index !== index || !open || !before.scale) box.scrollTo(0, 0);
      else box.scrollTo((box.scrollLeft * scale) / before.scale, (box.scrollTop * scale) / before.scale);
    }
    shown.current = { index, scale: open && ready ? scale : 0 };
  }, [index, scale, open, ready]);

  const canZoomOut = scale > fitWindow + 0.001;
  const canZoomIn = scale < 0.999;

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      // The close event is queued: skip it if the view has been reopened meanwhile.
      onClose={() => {
        if (dialog.current?.open) return;
        setChoice(null);
        onClose();
      }}
      className={`${styles.screen} bg-canvas text-text`}
    >
      {open && image && (
        <div className="flex size-full flex-col">
          <div className="flex flex-wrap items-center justify-end gap-2 border-b border-line bg-surface px-3 py-2">
            <div className={`${styles.heading} min-w-0 flex-1`}>
              <h2 id={titleId} className="line-clamp-2 text-card-title">
                {title || image.alt}
              </h2>
              {image.caption && (
                <p className={`${styles.caption} line-clamp-2 text-caption text-muted`}>{image.caption}</p>
              )}
            </div>

            <div className={`${styles.tools} flex items-center justify-end gap-2`}>
              {many && (
                <div className="flex items-center">
                  <IconButton label="Previous image" onClick={() => move(-1)}>
                    <path d="m15 5-7 7 7 7" />
                  </IconButton>
                  <p aria-live="polite" className="text-caption whitespace-nowrap text-muted">
                    {index + 1} / {images.length}
                    {/* Read out together with the number after a change of the image. */}
                    <span className="sr-only">: {image.alt}</span>
                  </p>
                  <IconButton label="Next image" onClick={() => move(1)}>
                    <path d="m9 5 7 7-7 7" />
                  </IconButton>
                </div>
              )}

              <div className="flex items-center">
                <IconButton
                  label="Zoom out"
                  disabled={!canZoomOut}
                  onClick={() => setChoice(Math.max(fitWindow, scale / zoomStep))}
                >
                  <path d="M5 12h14" />
                </IconButton>
                <output aria-label="Zoom level" className="text-caption text-muted">
                  {Math.round(scale * 100)}%
                </output>
                <IconButton
                  label="Zoom in"
                  disabled={!canZoomIn}
                  onClick={() => setChoice(Math.min(1, scale * zoomStep))}
                >
                  <path d="M12 5v14M5 12h14" />
                </IconButton>
              </div>

              <select
                aria-label="View mode"
                value={typeof current === "number" ? "custom" : current}
                onChange={(event) => {
                  viewport.current?.scrollTo(0, 0);
                  setChoice(event.target.value as Mode);
                }}
                className={
                  "rounded-control border border-muted bg-surface p-2 text-button text-text " +
                  "outline-offset-4 motion-safe:transition-feedback hover:bg-accent-soft active:bg-line focus-visible:outline-3 focus-visible:outline-accent"
                }
              >
                {typeof current === "number" && (
                  <option value="custom" disabled>
                    Custom zoom
                  </option>
                )}
                {start?.device && <option value="device">Device size</option>}
                <option value="width">Fit to width</option>
                <option value="window">Fit to window</option>
                <option value="actual">Actual size</option>
              </select>
            </div>

            <div className={styles.close}>
              <button
                type="button"
                data-close
                aria-label="Close"
                title="Close"
                onClick={() => dialog.current?.close()}
                className={iconButton}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-4"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={measure}
            // Focusable, so a long image can be scrolled with the keyboard.
            tabIndex={0}
            role="group"
            aria-label="Image view"
            className={`${styles.viewport} flex min-h-0 flex-1 overflow-auto overscroll-contain -outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent`}
          >
            {/* unoptimized: the original file is shown, so small details stay sharp. */}
            {ready && (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                unoptimized
                loading="eager"
                className="m-auto max-w-none shrink-0"
                // The size follows the chosen scale, so it cannot be a class.
                style={{
                  width: Math.floor(image.width * scale),
                  height: Math.floor(image.height * scale),
                }}
              />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
