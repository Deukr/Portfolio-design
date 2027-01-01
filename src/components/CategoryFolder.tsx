import type { ReactNode } from "react";
import { CategoryTab } from "./CategoryTab";

export interface CategoryFolderItem {
  id: string;
  /** Full name of the category. */
  label: string;
  /** Short name shown below `md`. */
  shortLabel: string;
  href: string;
}

export interface CategoryFolderProps {
  /** The categories, one tab each, in the order shown. */
  items: CategoryFolderItem[];
  /** `id` of the open category. */
  activeId: string;
  /** Accessible name of the navigation made of the tabs. */
  "aria-label": string;
  /** Content of the open category. It sits on the `accent-hover` panel. */
  children: ReactNode;
}

/**
 * A row of folder tabs joined to the panel with the content of the open category.
 * See the Docs page for states and usage.
 */
export function CategoryFolder({ items, activeId, "aria-label": ariaLabel, children }: CategoryFolderProps) {
  return (
    <div>
      <nav aria-label={ariaLabel}>
        <ul className="flex gap-2 px-4">
          {items.map(({ id, label, shortLabel, href }) => (
            <li key={id} className="flex min-w-0 flex-1">
              <CategoryTab label={label} shortLabel={shortLabel} href={href} active={id === activeId} />
            </li>
          ))}
        </ul>
      </nav>
      <div className="rounded-card bg-accent-hover px-6 py-4">{children}</div>
    </div>
  );
}
