import type { ComponentProps } from "react";
import { ArrowBadge } from "./ArrowBadge";
import styles from "./FolderCard.module.css";

export type FolderCardTone = "accent" | "tint" | "deep" | "soft";

export interface FolderCardProps
  extends Pick<ComponentProps<"button">, "id" | "onClick" | "aria-controls"> {
  /** Name of the category. */
  title: string;
  /** One short sentence about what the folder contains. */
  description: string;
  /** Fill of the folder. All folders have the same size and shape. */
  tone?: FolderCardTone;
  /**
   * Makes the folder a link to another page, loaded as a new document so keyboard focus
   * starts from the top. `onClick` and `aria-controls` are for the button only.
   */
  href?: string;
}

// With "reduce motion" the folder does not move when pressed, so its fill changes instead.
const tones: Record<FolderCardTone, string> = {
  accent: "bg-accent text-surface motion-reduce:group-active:bg-accent-hover",
  tint: `${styles.tint} text-accent-hover`,
  deep: "bg-accent-hover text-surface motion-reduce:group-active:bg-accent",
  soft: "bg-accent-soft text-accent-hover motion-reduce:group-active:bg-line",
};

/**
 * A large folder that opens one project category: a button, or a link with `href`.
 * See the Docs page for tones, states and accessibility.
 */
export function FolderCard({ title, description, tone = "soft", href, ...rest }: FolderCardProps) {
  const className =
    "group relative flex h-full min-h-48 w-full cursor-pointer rounded-card text-left " +
    "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent " +
    "motion-safe:transition-feedback motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-px lg:min-h-64";
  const content = (
    <>
      <span
        className={`flex w-full flex-col justify-between gap-6 overflow-hidden rounded-card px-3 pt-8 pb-4 md:p-6 md:pt-8 ${tones[tone]}`}
      >
        <span className="pr-6 font-display text-card-title md:text-heading">{title}</span>
        <span className="text-caption">{description}</span>
      </span>
      {/* The cut-out corner takes the page background, so the edge looks shaped. */}
      <span aria-hidden="true" className="absolute top-0 right-0 size-12 rounded-bl-card bg-canvas" />
      <span className="absolute top-0 right-0">
        <ArrowBadge size="lg" tone="accent-hover" />
      </span>
    </>
  );

  if (href) {
    return (
      <a id={rest.id} href={href} className={className}>
        {content}
      </a>
    );
  }
  return (
    <button {...rest} type="button" className={className}>
      {content}
    </button>
  );
}
