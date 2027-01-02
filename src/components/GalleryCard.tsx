"use client";

import { useId, type ReactNode } from "react";
import { ArrowBadge } from "./ArrowBadge";

export interface GalleryCardProps {
  /** Decorative cover. It fills a 4:3 area; the card does not crop or stretch it. */
  cover: ReactNode;
  /** Category line, for example "Print Design". */
  category: string;
  /** One or two sentences about the work. */
  description: string;
  /** Accessible name of the card. The name of the work is not shown on the card. */
  label: string;
  /** Called when the card is activated. */
  onClick?: () => void;
}

/**
 * A card of the work gallery: cover, category, description and arrow.
 * It opens details on the same page. For a link to a page use `WorkCard`.
 */
export function GalleryCard({ cover, category, description, label, onClick }: GalleryCardProps) {
  const id = useId();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-describedby={`${id}-category ${id}-description`}
      className={
        "group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-card border border-line " +
        "text-left outline-offset-4 motion-safe:transition-feedback hover:border-accent " +
        "focus-visible:border-accent focus-visible:outline-3 focus-visible:outline-accent " +
        "active:border-accent-hover motion-safe:active:translate-y-px"
      }
    >
      <span
        aria-hidden="true"
        className="relative block aspect-cover w-full bg-accent-soft motion-safe:transition-feedback group-hover:bg-surface group-focus-visible:bg-surface"
      >
        <span className="absolute inset-4 flex items-center justify-center gap-2">{cover}</span>
      </span>

      <span className="flex w-full flex-1 flex-col gap-2 bg-surface p-4 motion-safe:transition-feedback group-hover:bg-accent-soft group-focus-visible:bg-accent-soft">
        <span className="flex items-center justify-between gap-3">
          <span id={`${id}-category`} className="text-caption font-bold text-accent-hover">
            {category}
          </span>
          <ArrowBadge />
        </span>
        <span id={`${id}-description`} className="text-body text-muted">
          {description}
        </span>
      </span>
    </button>
  );
}
