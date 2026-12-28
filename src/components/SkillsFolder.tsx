"use client";

import { useEffect, useRef } from "react";
import { useOnScreen, useReducedMotion } from "./motion";
import { createSkillsWorld, type SkillsWorld } from "./skills-physics";
import styles from "./SkillsFolder.module.css";

export interface SkillsFolderProps {
  /** Whether the folder is open and the skills are out. */
  open: boolean;
  /** Called when the folder is clicked. */
  onOpenChange: (open: boolean) => void;
  /** Called when a skill starts or stops being dragged. */
  onDraggingChange?: (dragging: boolean) => void;
  /** Turns the motion off. The system "reduce motion" setting does it too. */
  reducedMotion?: boolean;
}

type Tone = "accent" | "deep" | "soft" | "surface" | "tint";

const tones: Record<Tone, string> = {
  accent: "border-accent bg-accent text-surface",
  deep: "border-accent-hover bg-accent-hover text-surface",
  soft: "border-line bg-accent-soft text-accent-hover",
  surface: "border-line bg-surface text-text",
  tint: `border-line ${styles.tint} text-accent-hover`,
};

// The first five peek out of the closed folder.
const skills: { label: string; tone: Tone }[] = [
  { label: "Graphic Design", tone: "deep" },
  { label: "UI/UX Design", tone: "soft" },
  { label: "Print Design", tone: "tint" },
  { label: "Social Media Management", tone: "surface" },
  { label: "Content Creation", tone: "accent" },
  { label: "AI Technologies", tone: "deep" },
  { label: "Video Editing", tone: "soft" },
  { label: "Web & CMS Management", tone: "accent" },
  { label: "Multilingual Content", tone: "surface" },
  { label: "Client Relations", tone: "tint" },
  { label: "Project Coordination", tone: "deep" },
  { label: "Team Leadership", tone: "soft" },
];

/**
 * A glass folder that throws the professional skills out as draggable capsules.
 * It fills its parent, which must have a height. See the Docs page.
 */
export function SkillsFolder({
  open,
  onOpenChange,
  onDraggingChange,
  reducedMotion = false,
}: SkillsFolderProps) {
  const systemReduced = useReducedMotion();
  const reduced = reducedMotion || systemReduced;
  const root = useRef<HTMLDivElement>(null);
  const folder = useRef<HTMLButtonElement>(null);
  const world = useRef<SkillsWorld | null>(null);
  const onScreen = useOnScreen(root);
  const notifyDragging = useRef(onDraggingChange);

  useEffect(() => {
    notifyDragging.current = onDraggingChange;
  }, [onDraggingChange]);

  useEffect(() => {
    if (!root.current || !folder.current) return;
    const created = createSkillsWorld({
      root: root.current,
      folder: folder.current,
      capsules: [...root.current.querySelectorAll<HTMLElement>("[data-skill]")],
      onDraggingChange: (dragging) => notifyDragging.current?.(dragging),
    });
    world.current = created;
    return () => {
      created.destroy();
      world.current = null;
    };
  }, []);

  useEffect(() => world.current?.setReducedMotion(reduced), [reduced]);
  useEffect(() => world.current?.setOpen(open), [open]);
  useEffect(() => world.current?.setRunning(onScreen), [onScreen]);

  return (
    <div
      ref={root}
      className={styles.root}
      data-open={open || undefined}
      data-reduced={reduced || undefined}
    >
      <span className={styles.back} aria-hidden="true" />

      <button
        ref={folder}
        type="button"
        className={styles.folder}
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
      >
        <span className={styles.front}>
          <span className={styles.star} aria-hidden="true">
            ✧
          </span>
          <span className="font-display text-card-title md:text-heading">My Creative Skills</span>
        </span>
      </button>

      <ul
        aria-label="Professional skills"
        aria-hidden={!open}
        className={styles.skills}
      >
        {skills.map(({ label, tone }) => (
          <li key={label}>
            <button
              type="button"
              data-skill
              tabIndex={open ? 0 : -1}
              aria-describedby="skill-move-help"
              className={`${styles.skill} rounded-full border px-3 py-2 text-caption font-bold md:px-4 md:text-button ${tones[tone]}`}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      <span id="skill-move-help" className="sr-only">
        Drag a skill, or press it to toss it. With a keyboard, use the arrow keys to move it.
      </span>
    </div>
  );
}
