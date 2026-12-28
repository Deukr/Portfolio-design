import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export interface WorkCardProps {
  /** Cover image, imported from `src/assets`. Cropped to the `cover` aspect ratio. */
  cover: StaticImageData;
  /** Name of the work. It starts the accessible name of the link. */
  title: string;
  /** One or two sentences about the work. */
  description: string;
  /** Where the card leads. */
  href: string;
}

/**
 * A clickable card for one work: cover, title and short description.
 * The whole card is a single link.
 */
export function WorkCard({ cover, title, description, href }: WorkCardProps) {
  return (
    <Link
      href={href}
      className={
        "group flex flex-col overflow-hidden rounded-card border border-line bg-surface " +
        "outline-offset-4 hover:border-accent hover:bg-accent-soft " +
        "focus-visible:outline-3 focus-visible:outline-accent"
      }
    >
      {/* Decorative: the title already names the work. */}
      <Image
        src={cover}
        alt=""
        sizes="(min-width: 768px) 33vw, 100vw"
        className="aspect-cover w-full object-cover"
      />
      <div className="flex flex-col gap-2 p-4">
        <h3 className="font-display text-card-title text-text group-hover:text-accent-hover">
          {title}
        </h3>
        <p className="text-body text-muted">
          {description}
        </p>
      </div>
    </Link>
  );
}
