import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowBadge } from "./ArrowBadge";

export interface WorkCardProps {
  /** Cover image, imported from `src/assets`. Cropped to the `cover` aspect ratio. */
  cover: StaticImageData;
  /** Name of the work. It starts the accessible name of the link. */
  title: string;
  /** Your role in the work. Shown with the year under the title. */
  role?: string;
  /** Year of the work. */
  year?: number;
  /** Kinds of work, shown as small labels under the description. */
  tags?: string[];
  /** One or two sentences about the work. */
  description: string;
  /** Where the card leads. */
  href: string;
  /**
   * Loads the target as a new document: a plain `<a>` instead of the client-side `Link`.
   * Nothing of the current page stays in the DOM, so keyboard focus starts from the top.
   */
  reloadDocument?: boolean;
  /** The card lies on an `accent` area: the focus outline is `surface`, so it stays visible. */
  onAccent?: boolean;
  /**
   * A lower card: slim window bar, tighter spacing and, from `md`, a 16:9 cover area.
   * The whole cover is shown, with `accent-soft` at the sides where its proportions differ.
   */
  compact?: boolean;
}

/**
 * A clickable card for one work, styled as a browser window: the cover, then the title,
 * role and year, short description, tags and an arrow. The whole card is a single link.
 */
export function WorkCard({
  cover,
  title,
  role,
  year,
  tags,
  description,
  href,
  reloadDocument = false,
  onAccent = false,
  compact = false,
}: WorkCardProps) {
  const meta = [role, year].filter(Boolean).join(" · ");
  const Anchor = reloadDocument ? "a" : Link;
  return (
    <Anchor
      href={href}
      className={
        "group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface " +
        "outline-offset-4 hover:border-accent hover:bg-accent-soft focus-visible:outline-3 " +
        "motion-safe:transition-feedback active:border-accent-hover active:bg-accent-soft motion-safe:active:translate-y-px " +
        (onAccent ? "focus-visible:outline-surface" : "focus-visible:outline-accent")
      }
    >
      {/* The top of a browser window: decoration only. */}
      <span
        aria-hidden="true"
        className={`flex items-center gap-2 border-b border-line bg-accent-soft px-4 ${compact ? "py-2" : "py-3"}`}
      >
        <span className="size-2 rounded-full bg-accent" />
        <span className="size-2 rounded-full bg-accent" />
        <span className="size-2 rounded-full bg-accent" />
        <span className={`ml-3 w-1/2 rounded-control bg-surface ${compact ? "h-2" : "h-3"}`} />
      </span>
      {/* Decorative: the title already names the work. */}
      <Image
        src={cover}
        alt=""
        sizes="(min-width: 1280px) 564px, (min-width: 768px) 50vw, 100vw"
        className={`aspect-cover w-full ${
          compact ? "bg-accent-soft object-contain md:aspect-illustration" : "object-cover"
        }`}
      />
      <div className={`flex flex-col gap-2 px-4 ${compact ? "py-3" : "py-4"}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="font-display text-card-title text-text group-hover:text-accent-hover group-active:text-accent-hover motion-safe:transition-feedback md:text-heading">
              {title}
            </h3>
            {meta && <p className="text-caption text-muted">{meta}</p>}
          </div>
          <ArrowBadge size="lg" />
        </div>
        <p className="text-body text-muted">
          {description}
        </p>
      </div>
      {tags && tags.length > 0 && (
        // At the bottom, so the tags of the cards in a row line up.
        <ul aria-label="Tags" className={`mt-auto flex flex-wrap gap-2 px-4 ${compact ? "pb-3" : "pb-4"}`}>
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-control border border-line px-3 py-2 text-caption text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </Anchor>
  );
}
