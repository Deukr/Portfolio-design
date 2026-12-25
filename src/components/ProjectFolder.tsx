"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./ProjectFolder.module.css";

export type ProjectCategoryId = "social-media" | "print" | "ui-ux" | "ai-content";

export interface ProjectFolderProps {
  /** Whether the folder is open and shows the four categories. */
  open: boolean;
  /** Called when the folder itself is clicked. */
  onOpenChange: (open: boolean) => void;
  /** Called when a category is activated. */
  onCategorySelect?: (id: ProjectCategoryId) => void;
}

const categories: { id: ProjectCategoryId; label: string }[] = [
  { id: "social-media", label: "Social Media Design" },
  { id: "print", label: "Print Design" },
  { id: "ui-ux", label: "UI/UX & Web Design" },
  { id: "ai-content", label: "AI & Content Creation" },
];

const clamp = (value: number, max: number) => Math.max(-max, Math.min(max, value));

/**
 * Interactive folder with the four project categories.
 * See the Docs page for states, motion and accessibility.
 */
export function ProjectFolder({ open, onOpenChange, onCategorySelect }: ProjectFolderProps) {
  // The entrance animation plays once. Opening the folder ends it for good.
  const [introEnded, setIntroEnded] = useState(open);
  if (open && !introEnded) setIntroEnded(true);
  const folderRef = useRef<HTMLButtonElement>(null);
  const idleTimer = useRef<number | undefined>(undefined);

  // The tilt is written straight to the DOM: pointer moves must not re-render.
  function resetTilt() {
    window.clearTimeout(idleTimer.current);
    const folder = folderRef.current;
    if (!folder) return;
    delete folder.dataset.tracking;
    for (const name of ["--rx", "--ry", "--rz"]) folder.style.removeProperty(name);
  }

  useEffect(() => {
    if (open) resetTilt();
    return () => window.clearTimeout(idleTimer.current);
  }, [open]);

  // The folder tilts toward the pointer.
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const folder = folderRef.current;
    if (!folder || open || event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (event.clientY - rect.top - rect.height * 0.55) / (rect.height / 2);

    folder.dataset.tracking = "";
    folder.style.setProperty("--rx", `${clamp(-y * 20, 20)}deg`);
    folder.style.setProperty("--ry", `${clamp(x * 25, 25)}deg`);
    folder.style.setProperty("--rz", `${clamp(x * 5, 5)}deg`);

    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(resetTilt, 850);
  }

  return (
    <div
      className={styles.stage}
      data-open={open || undefined}
      data-intro-ended={introEnded || undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className={styles.glow} aria-hidden="true" />
      <span className={`${styles.spark} ${styles.sparkRight}`} aria-hidden="true">
        ✦
      </span>
      <span className={`${styles.spark} ${styles.sparkLeft}`} aria-hidden="true">
        ✧
      </span>

      <button
        ref={folderRef}
        type="button"
        className={styles.folder}
        aria-label={open ? "Close portfolio" : "Open portfolio"}
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
      >
        <span className={styles.motion}>
          <span className={styles.float}>
            <span className={styles.back} />
            <span className={styles.paper} />
            <span className={`${styles.paper} ${styles.paperTwo}`} />
            <span className={styles.front}>✧</span>
          </span>
        </span>
      </button>

      {categories.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`${styles.category} ${styles[id]}`}
          onClick={() => onCategorySelect?.(id)}
        >
          {label}
        </button>
      ))}

      <span className={styles.hint} aria-live="polite">
        {open ? "Choose a project category · Click folder to close" : "Click to open my portfolio"}
      </span>
    </div>
  );
}
