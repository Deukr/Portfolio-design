"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./Intro.module.css";

export interface IntroProps {
  /**
   * The first screen of a page. The elements marked with `data-intro-item` appear one after
   * another, in the order of the document: `rise` (fade and move up), `fade`, `reveal`
   * (uncovered from top to bottom) or `card` (rises, its picture is uncovered).
   */
  children: ReactNode;
}

// Seconds. The last element starts `SPREAD` after the first, so the whole intro ends within 1.5 s.
const STEP = 0.12;
const SPREAD = 0.7;
const FADE = 0.6;
const REVEAL = 0.8;
const SOFT = 0.3; // "reduce motion": everything fades in together

const RISE = 24; // px

// The negative insets leave room for decorations that stick out of a photo.
const COVERED = "inset(-15% -15% 115% -15%)";
const UNCOVERED = "inset(-15% -15% -15% -15%)";

/**
 * Plays the entrance of the first screen each time the page is shown.
 * See the Docs page for usage.
 */
export function Intro({ children }: IntroProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const element = root.current;
      if (!element || !contextSafe) return;
      let timeline: gsap.core.Timeline | undefined;

      const play = contextSafe(() => {
        // A card that starts below the screen would play unseen: it is left to `Reveal`
        // (`data-reveal` on the same element), which shows it when it is scrolled to.
        const items = Array.from(element.querySelectorAll<HTMLElement>("[data-intro-item]")).filter(
          (item) => {
            const later =
              item.dataset.introItem === "card" &&
              item.dataset.reveal !== undefined &&
              item.getBoundingClientRect().top >= window.innerHeight;
            if (later) item.dataset.introSkip = "";
            else delete item.dataset.introSkip;
            return !later;
          },
        );
        // Already visible: the script came after the CSS fallback.
        // Hiding the content again would make it blink.
        if (!items.length || getComputedStyle(items[0]).opacity !== "0") {
          element.dataset.intro = "done";
          return;
        }

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const animated: Element[] = [...items];
        const step = items.length > 1 ? Math.min(STEP, SPREAD / (items.length - 1)) : 0;
        const next = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            // Nothing stays on the elements, so their own hover effects work as before.
            gsap.set(animated, { clearProps: "opacity,transform,translate,rotate,scale,clipPath" });
            element.dataset.intro = "done";
          },
        });

        const uncover = (target: Element, at: number) =>
          next.fromTo(target, { clipPath: COVERED }, { clipPath: UNCOVERED, duration: REVEAL }, at);

        // "Reduce motion": opacity only, with no movement, uncovering or sequence.
        if (reduced) next.fromTo(items, { opacity: 0 }, { opacity: 1, duration: SOFT, ease: "none" });

        (reduced ? [] : items).forEach((item, index) => {
          const kind = item.dataset.introItem;
          const at = index * step;
          const y = kind === "fade" || kind === "reveal" ? 0 : RISE;
          // `opacity`, not `autoAlpha`: the hidden elements can still take keyboard focus.
          next.fromTo(item, { opacity: 0, y }, { opacity: 1, y: 0, duration: FADE }, at);

          if (kind === "reveal") uncover(item, at);
          const picture = kind === "card" ? item.querySelector("img") : null;
          if (picture) {
            animated.push(picture);
            uncover(picture, at);
          }
        });

        timeline = next;
        // The first frame is set by now, so the CSS that hid the elements can let go.
        element.dataset.intro = "running";
      });

      // The back and forward buttons can restore a page as it was left, without running the
      // effects again: hide the content on leaving and play the intro on return.
      const leave = () => {
        timeline?.revert();
        element.dataset.intro = "pending";
      };
      const comeBack = (event: PageTransitionEvent) => {
        if (event.persisted) play();
      };

      play();
      window.addEventListener("pagehide", leave);
      window.addEventListener("pageshow", comeBack);

      return () => {
        window.removeEventListener("pagehide", leave);
        window.removeEventListener("pageshow", comeBack);
        // Cache Components keeps a left page hidden in the DOM: it must be ready to play again.
        element.dataset.intro = "pending";
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} data-intro="pending" className={styles.root}>
      {children}
    </div>
  );
}
