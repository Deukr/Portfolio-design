"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./FolderTabs.module.css";

export interface FolderTab {
  /** Short name shown on the tab from `md`. Below `md` the tab shows a number instead. */
  label: string;
  /** Heading of the panel, rendered as `h3`. */
  title: string;
  /** Text of the panel. */
  text: string;
  /** Decorative picture of the panel. Without it an empty frame keeps its place. */
  image?: StaticImageData;
}

export interface FolderTabsProps {
  /** Tabs in order. They are numbered automatically: 01, 02 and so on. */
  items: FolderTab[];
  /** Accessible name of the tab list. */
  "aria-label": string;
}

const focus = "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent";

/**
 * A folder with numbered tabs: one panel is open at a time.
 * See the Docs page for states, keyboard use and usage.
 */
export function FolderTabs({ items, "aria-label": ariaLabel }: FolderTabsProps) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const active = Math.min(selected, items.length - 1);

  function onKeyDown(event: KeyboardEvent) {
    const target = {
      ArrowLeft: (active - 1 + items.length) % items.length,
      ArrowRight: (active + 1) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];

    if (target === undefined) return;
    event.preventDefault();
    setSelected(target);
    tabs.current[target]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={ariaLabel} className="flex gap-2 px-4">
        {items.map((item, index) => (
          <button
            key={item.label}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={onKeyDown}
            className={`flex min-w-0 flex-1 flex-col items-center gap-2 rounded-t-card border border-b-0 px-2 py-3 motion-safe:transition-feedback ${focus} ${
              index === active
                ? `${styles.open} border-accent-hover bg-accent-hover text-surface`
                : "border-line bg-accent-soft text-accent-hover hover:bg-line active:border-accent active:bg-line"
            }`}
          >
            <span className="text-caption md:hidden">{String(index + 1).padStart(2, "0")}</span>
            <span className="sr-only font-display text-card-title md:not-sr-only">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* All panels share one grid cell, so the folder keeps the height of the longest one. */}
      <div className="grid rounded-card bg-accent-hover p-6 text-surface">
        {items.map((item, index) => (
          <div
            key={item.label}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            className={`col-start-1 row-start-1 grid content-start items-center gap-6 md:grid-cols-5 md:content-center md:gap-8 ${index === active ? "" : "invisible"}`}
          >
            {/* The picture frame. It stays empty until the tab gets an image. */}
            <div className="relative aspect-illustration overflow-hidden rounded-card border-2 border-surface/50 md:col-span-2">
              {item.image && (
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover object-bottom"
                />
              )}
            </div>
            <div className="md:col-span-3">
              <h3 className="font-display text-card-title md:text-heading">{item.title}</h3>
              <p className="mt-3 text-body">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
