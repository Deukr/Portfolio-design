"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import canva from "@/assets/tools/canva.png";
import capcut from "@/assets/tools/capcut.png";
import chatgpt from "@/assets/tools/chatgpt.svg";
import claude from "@/assets/tools/claude.svg";
import figma from "@/assets/tools/figma.svg";
import suno from "@/assets/tools/suno.png";
import wordpress from "@/assets/tools/wordpress.png";
import { useOnScreen, useReducedMotion } from "./motion";
import styles from "./ToolOrbit.module.css";

export interface ToolOrbitProps {
  /** The content inside the track. */
  children?: ReactNode;
  /** Makes the composition taller on narrow screens, when the content needs more room. */
  expanded?: boolean;
  /** Holds the tools still, for example while something inside is dragged. */
  paused?: boolean;
  /** Turns the motion off. The system "reduce motion" setting does it too. */
  reducedMotion?: boolean;
}

// Clockwise order. "& more" has no logo.
const tools: { name: string; logo?: StaticImageData }[] = [
  { name: "Figma", logo: figma },
  { name: "Canva", logo: canva },
  { name: "CapCut", logo: capcut },
  { name: "WordPress", logo: wordpress },
  { name: "ChatGPT", logo: chatgpt },
  { name: "Claude", logo: claude },
  { name: "Suno AI", logo: suno },
  { name: "& more" },
];

const LAP_SECONDS = 60;

interface Track {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
}

const trackLength = ({ width, height, radius }: Track) =>
  2 * (width + height) - 8 * radius + 2 * Math.PI * radius;

/** The point `distance` pixels along the track, clockwise from the start of the top side. */
function pointAt(track: Track, distance: number): [number, number] {
  const { left, top, width, height, radius: r } = track;
  const right = left + width;
  const bottom = top + height;
  const across = width - 2 * r;
  const down = height - 2 * r;
  const arc = (Math.PI / 2) * r;
  const corner = (x: number, y: number, start: number, done: number): [number, number] => [
    x + r * Math.cos(start + done / r),
    y + r * Math.sin(start + done / r),
  ];
  let d = distance % trackLength(track);

  if (d < across) return [left + r + d, top];
  d -= across;
  if (d < arc) return corner(right - r, top + r, -Math.PI / 2, d);
  d -= arc;
  if (d < down) return [right, top + r + d];
  d -= down;
  if (d < arc) return corner(right - r, bottom - r, 0, d);
  d -= arc;
  if (d < across) return [right - r - d, bottom];
  d -= across;
  if (d < arc) return corner(left + r, bottom - r, Math.PI / 2, d);
  d -= arc;
  if (d < down) return [left, bottom - r - d];
  d -= down;
  return corner(left + r, top + r, Math.PI, d);
}

/**
 * Tool logos that travel clockwise along a rounded rectangle around the content.
 * See the Docs page for states, motion and accessibility.
 */
export function ToolOrbit({
  children,
  expanded = false,
  paused = false,
  reducedMotion = false,
}: ToolOrbitProps) {
  const systemReduced = useReducedMotion();
  const reduced = reducedMotion || systemReduced;
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const onScreen = useOnScreen(root);
  const [track, setTrack] = useState<Track | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  // Share of a lap that has passed, so a resize does not move the tools around.
  const progress = useRef(0);
  const moving = onScreen && !reduced && !paused && !hovered && !focused && !stopped;

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      const item = list.current?.querySelector<HTMLElement>("li");
      const plate = item?.querySelector<HTMLElement>("[data-plate]");
      if (!item || !plate) return;
      // The line runs through the centers of the logo plates.
      const left = item.offsetWidth / 2;
      const top = plate.offsetHeight / 2;
      const width = element.clientWidth - item.offsetWidth;
      const height = element.clientHeight - item.offsetHeight;
      const radius = element.clientWidth < 700 ? 16 : 48;
      setTrack({ left, top, width, height, radius });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("li");
    if (!track || !items) return;
    const length = trackLength(track);

    function draw() {
      items!.forEach((item, index) => {
        const [x, y] = pointAt(track!, (progress.current + index / items!.length) * length);
        item.style.transform = `translate(${x - track!.left}px, ${y - track!.top}px)`;
      });
    }

    draw();
    if (!moving) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      progress.current = (progress.current + (now - last) / (LAP_SECONDS * 1000)) % 1;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [track, moving]);

  return (
    <div ref={root} className={styles.orbit} data-expanded={expanded || undefined}>
      {track && (
        <svg aria-hidden="true" className={styles.line}>
          <rect
            x={track.left}
            y={track.top}
            width={track.width}
            height={track.height}
            rx={track.radius}
          />
        </svg>
      )}

      <div className={styles.center}>{children}</div>

      <ul
        ref={list}
        aria-label="Tools I use"
        className={styles.tools}
        data-ready={track ? "" : undefined}
      >
        {tools.map(({ name, logo }) => (
          <li key={name} className={styles.item}>
            <button
              type="button"
              aria-pressed={stopped}
              aria-label={`${name}: pause the moving tools`}
              onClick={() => setStopped((value) => !value)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
              onPointerLeave={() => setHovered(false)}
              onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
              onBlur={() => setFocused(false)}
              className="group flex w-full cursor-pointer flex-col items-center gap-2 rounded-control outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent"
            >
              <span
                data-plate
                className="flex size-12 items-center justify-center rounded-card border border-line bg-surface group-hover:border-accent"
              >
                {logo ? (
                  <Image
                    src={logo}
                    alt=""
                    unoptimized
                    draggable={false}
                    className="size-8 object-contain"
                  />
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8 fill-accent">
                    <circle cx="5" cy="12" r="2" />
                    <circle cx="12" cy="12" r="2" />
                    <circle cx="19" cy="12" r="2" />
                  </svg>
                )}
              </span>
              <span className="text-caption whitespace-nowrap text-muted">{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
