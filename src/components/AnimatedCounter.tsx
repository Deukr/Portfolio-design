"use client";

import { useEffect, useRef, useState } from "react";

export interface AnimatedCounterProps {
  /** The final number: a whole number, not negative. 45000 is shown as "45K". */
  value: number;
  /** Text after the number, for example "+". */
  suffix?: string;
}

const DURATION = 1800;

// Compact form: 850, 45K, 999K, 1M, 1.5M. Rounds down, so the end value is never shown early.
function formatCompact(number: number) {
  if (number >= 1_000_000) return `${Math.floor(number / 100_000) / 10}M`;
  if (number >= 1_000) return `${Math.floor(number / 1_000)}K`;
  return String(Math.floor(number));
}

/**
 * A number that counts up from 0 once, when it first appears on the screen.
 * With reduced motion (or without JavaScript) the final number is shown at once.
 * See the Docs page for props, behavior and accessibility.
 */
export function AnimatedCounter({ value, suffix = "" }: AnimatedCounterProps) {
  const [current, setCurrent] = useState(0);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Keeps the number final if motion is turned on again later.
      const frame = requestAnimationFrame(() => setCurrent(value));
      return () => cancelAnimationFrame(frame);
    }

    let frame = 0;
    let start: number | undefined;

    function step(time: number) {
      start ??= time;
      const progress = Math.min((time - start) / DURATION, 1);
      const eased = 1 - (1 - progress) ** 3; // ease-out
      setCurrent(value * eased);
      if (progress < 1) frame = requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  const final = formatCompact(value) + suffix;
  const running = current < value;

  // Both numbers share one grid cell: the hidden final one keeps the space, so nothing shifts.
  return (
    <span ref={root} className="inline-grid">
      <span className="sr-only">{final}</span>
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 motion-reduce:visible noscript:visible"
      >
        {final}
      </span>
      <span
        aria-hidden="true"
        className={`col-start-1 row-start-1 motion-reduce:invisible noscript:invisible ${running ? "tabular-nums" : ""}`}
      >
        {formatCompact(current) + suffix}
      </span>
    </span>
  );
}
