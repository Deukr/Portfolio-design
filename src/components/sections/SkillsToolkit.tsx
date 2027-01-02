"use client";

import { useState } from "react";
import { RevealWords } from "@/components/animations/RevealWords";
import { useReducedMotion } from "@/components/motion";
import { SkillsFolder } from "@/components/SkillsFolder";
import { ToolOrbit } from "@/components/ToolOrbit";
import styles from "./SkillsToolkit.module.css";

export interface SkillsToolkitProps {
  /** Whether the folder is open at first. */
  defaultOpen?: boolean;
  /** Turns the motion off. The system "reduce motion" setting does it too. */
  reducedMotion?: boolean;
}

/** The "Skills & Toolkit" section: the skills folder inside the moving tools. */
export function SkillsToolkit({ defaultOpen = false, reducedMotion = false }: SkillsToolkitProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [dragging, setDragging] = useState(false);
  const systemReduced = useReducedMotion();
  const still = reducedMotion || systemReduced;

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-4">
      <h2
        data-reveal="title"
        id="skills-title"
        className="mb-8 text-center font-display text-stat font-black md:text-display"
      >
        <RevealWords text="Skills &" />{" "}
        <span className="text-accent">
          <RevealWords text="Toolkit" />
        </span>
      </h2>

      {/* On narrow screens the track uses the page padding too. */}
      <div className="-mx-4 md:mx-0">
        <ToolOrbit expanded={open} paused={dragging} reducedMotion={reducedMotion}>
          <div className="flex h-full flex-col gap-4">
            <h3 className="text-center font-display text-heading">What I Do</h3>
            <div className="min-h-0 flex-1">
              <SkillsFolder
                open={open}
                onOpenChange={setOpen}
                onDraggingChange={setDragging}
                reducedMotion={reducedMotion}
              />
            </div>
            <h3 className={`${styles.eyebrow} text-center text-caption font-bold text-accent`}>
              WHAT I USE
            </h3>
          </div>
        </ToolOrbit>
      </div>

      <p aria-live="polite" className="mt-6 text-center text-caption text-accent">
        {!open ? "Click to open my skills" : still ? "Explore my skills." : "Drag, drop & explore."}
      </p>
    </section>
  );
}
