import Link from "next/link";
// The same folder curves as on the About page, so the two folders cannot drift apart.
import folder from "./FolderTabs.module.css";

export interface CategoryTabProps {
  /** Full name of the category. It is always the accessible name of the link. */
  label: string;
  /** Short name shown below `md`, where the full one does not fit. */
  shortLabel: string;
  /** Where the tab leads. */
  href: string;
  /** The open folder: `accent-hover` fill, joined to the panel below, `aria-current="page"`. */
  active?: boolean;
}

/**
 * A folder tab that links to one category. It looks like a tab of `FolderTabs`.
 * See the Docs page for states and usage.
 */
export function CategoryTab({ label, shortLabel, href, active = false }: CategoryTabProps) {
  return (
    <Link
      href={href}
      // The page stays where it is: only the content of the folder changes.
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={
        "flex min-w-0 flex-1 items-center justify-center rounded-t-card border border-b-0 px-2 py-3 " +
        "text-center font-display text-card-title motion-safe:transition-feedback " +
        "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent " +
        (active
          ? `${folder.open} border-accent-hover bg-accent-hover text-surface`
          : "border-line bg-accent-soft text-accent-hover hover:bg-line active:border-accent active:bg-line")
      }
    >
      {/* Screen readers hear the full name at every width. */}
      <span className="sr-only md:not-sr-only">{label}</span>
      <span aria-hidden="true" className="md:hidden">
        {shortLabel}
      </span>
    </Link>
  );
}
