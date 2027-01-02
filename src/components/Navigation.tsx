"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

export type NavigationItemId = "home" | "about" | "projects" | "skills" | "contact";

export interface NavigationProps {
  /** The active item, or `undefined` when none is active. Marked with `aria-current="page"`. */
  activeItem?: NavigationItemId;
  /**
   * Called when an item is activated by mouse, touch or keyboard.
   * Call `event.preventDefault()` to handle the item yourself, for example to open a dialog
   * or the folder. The component never moves focus into your dialog or folder: you do that.
   */
  onItemSelect?: (id: NavigationItemId, event: MouseEvent<HTMLAnchorElement>) => void;
  /** Accessible name of the navigation landmark. */
  "aria-label"?: string;
  /** Makes the logo a link to this address. Without it, the logo is plain text. */
  logoHref?: string;
}

/** The main links of the site. The footer shows the same ones. */
export const navigationItems: { id: NavigationItemId; label: string; href: string }[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "projects", label: "Projects", href: "/work" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const focusRing =
  "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent";

/** Matches the `lg` breakpoint: from here the links are shown in a row. */
const WIDE_QUERY = "(min-width: 1024px)";

/**
 * Site header navigation: the logo and the main links.
 * On a narrow screen the links collapse into a menu opened by the Menu button.
 * See the Docs page for props, states, tokens and accessibility.
 */
export function Navigation({
  activeItem,
  onItemSelect,
  "aria-label": ariaLabel = "Main",
  logoHref,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Opening the menu moves focus to the active item, or to the first one.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const target =
      panel?.querySelector<HTMLAnchorElement>('a[aria-current="page"]') ??
      panel?.querySelector<HTMLAnchorElement>("a");
    target?.focus();
  }, [open]);

  // Close the menu when the screen becomes wide, and on a click outside the header.
  useEffect(() => {
    const wide = window.matchMedia(WIDE_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Escape closes the menu and returns focus to the Menu button.
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggleRef.current?.focus();
    }
  }

  // Tabbing out of the header closes the menu without moving focus.
  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  function handleSelect(id: NavigationItemId, event: MouseEvent<HTMLAnchorElement>) {
    onItemSelect?.(id, event);
    if (!open) return;
    const link = event.currentTarget;
    setOpen(false);
    // A followed link: the browser scrolls to the section, and the next Tab continues from there.
    // Focusing the Menu button would scroll the page back to the header.
    if (!event.defaultPrevented) return;
    // The item was handled by the page. Focus is not forced anywhere: only if it would be lost
    // (nothing such as a dialog took it), it goes back to the Menu button.
    requestAnimationFrame(() => {
      const active = document.activeElement;
      if (active === link || active === document.body) {
        toggleRef.current?.focus({ preventScroll: true });
      }
    });
  }

  const logo = (
    <span className="text-card-title md:text-heading">PORTFOLIO</span>
  );

  return (
    <header
      id="nav"
      ref={headerRef}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      className="relative flex items-center justify-between gap-4"
    >
      {logoHref ? (
        <a
          href={logoHref}
          className={`rounded-control underline decoration-transparent hover:decoration-current active:text-accent-hover motion-safe:transition-feedback ${focusRing}`}
        >
          {logo}
        </a>
      ) : (
        logo
      )}

      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={`relative rounded-control border border-muted bg-surface px-3 py-2 text-button text-text after:absolute after:-inset-2 hover:bg-accent-soft active:bg-line motion-safe:transition-feedback lg:hidden ${focusRing}`}
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav
        ref={panelRef}
        id={panelId}
        // Lets a click on the panel padding keep focus inside the header, so the menu stays open.
        tabIndex={-1}
        aria-label={ariaLabel}
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full z-10 mt-2 rounded-card border border-line bg-surface p-4 lg:static lg:mt-0 lg:block lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0`}
      >
        <ul className="flex flex-col gap-2 lg:flex-row lg:gap-6">
          {navigationItems.map(({ id, label, href }) => {
            const active = id === activeItem;
            return (
              <li key={id}>
                <a
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={(event) => handleSelect(id, event)}
                  className={`block rounded-control py-3 text-body underline active:text-accent motion-safe:transition-feedback lg:py-2 ${
                    active ? "text-accent-hover" : "text-text decoration-transparent hover:decoration-current"
                  } ${focusRing}`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
