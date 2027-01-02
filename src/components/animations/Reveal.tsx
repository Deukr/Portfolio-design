"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export interface RevealProps {
  /**
   * Content of a page. The elements marked with `data-reveal` appear once, when they are
   * scrolled into view: `title` (word by word, with `RevealWords`), `rise` (fades in and
   * moves up), `item` (a card or a list entry, one after another) or `fade` (a picture or
   * a block with pictures).
   */
  children: ReactNode;
}

const DURATION = 0.55; // seconds
const RISE = 14; // px
const STEP = 0.1; // between the elements that enter together
const MAX_DELAY = 0.4; // so a long jump down the page does not build a queue
const WORD_STEP = 0.06;
const WORDS_SPREAD = 0.3;
const SOFT = 0.3; // "reduce motion": a short fade

/** What actually moves: the words of a heading, otherwise the element itself. */
function parts(element: HTMLElement) {
  const words = element.querySelectorAll<HTMLElement>("[data-reveal-word]");
  return element.dataset.reveal === "title" && words.length ? Array.from(words) : [element];
}

/**
 * Reveals blocks of a page on scroll. The wrapper has no box of its own.
 * See the Docs page for usage.
 */
export function Reveal({ children }: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      if (!element) return;

      const queries = {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      };
      gsap.matchMedia().add(queries, (context, contextSafe) => {
        // "Reduce motion": opacity only, with no movement, sequence or delay.
        const reduced = Boolean(context.conditions?.reduced);
        const moves = (item: HTMLElement) => !reduced && item.dataset.reveal !== "fade";

        // Only what is still below the screen is hidden, so nothing visible blinks. What was
        // revealed before stays, the first screen belongs to `Intro` (except what it passes on,
        // `data-intro-skip`), and an element inside another marked one moves with it.
        const waiting = Array.from(element.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
          (item) =>
            item.dataset.revealed === undefined &&
            (!item.closest("[data-intro]") || item.dataset.introSkip !== undefined) &&
            !item.parentElement?.closest("[data-reveal]") &&
            item.getBoundingClientRect().top >= window.innerHeight,
        );
        if (!waiting.length || !contextSafe) return;

        waiting.forEach((item) => {
          gsap.set(parts(item), { opacity: 0, ...(moves(item) ? { y: RISE } : {}) });
        });

        const show = contextSafe((item: HTMLElement, delay: number) => {
          if (item.dataset.revealed !== undefined) return;
          item.dataset.revealed = "";

          const targets = parts(item);
          gsap.to(targets, {
            opacity: 1,
            ...(moves(item) ? { y: 0 } : {}),
            duration: reduced ? SOFT : DURATION,
            ease: "power2.out",
            delay: reduced ? 0 : delay,
            stagger:
              !reduced && targets.length > 1 ? Math.min(WORD_STEP, WORDS_SPREAD / (targets.length - 1)) : 0,
            // Nothing stays on the elements, so their own hover effects work as before.
            onComplete: () => {
              gsap.set(targets, { clearProps: "opacity,transform,translate,rotate,scale" });
            },
          });
        });

        ScrollTrigger.batch(waiting, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            batch.forEach((item, index) => show(item as HTMLElement, Math.min(index * STEP, MAX_DELAY))),
        });

        // A control reached with the keyboard is shown at once.
        const onFocus = (event: FocusEvent) => {
          const item = waiting.find((block) => block.contains(event.target as Node));
          if (item) show(item, 0);
        };
        element.addEventListener("focusin", onFocus);

        // The page can grow or shrink (a gallery opens, pictures load): measure again.
        let timer = 0;
        const observer = new ResizeObserver(() => {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
        });
        observer.observe(document.body);

        return () => {
          window.clearTimeout(timer);
          observer.disconnect();
          element.removeEventListener("focusin", onFocus);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
