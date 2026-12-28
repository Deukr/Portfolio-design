"use client";

import { useRef, useState, type MouseEvent } from "react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Button } from "@/components/Button";
import { Navigation } from "@/components/Navigation";
import { ProjectFolder, type ProjectCategoryId } from "@/components/ProjectFolder";
import styles from "./page.module.css";

const readHash = () => window.location.hash.slice(1);

export function HeroScreen() {
  const [folderOpen, setFolderOpen] = useState(false);
  const folderArea = useRef<HTMLDivElement>(null);

  // Categories belong to the Selected work section, which follows the URL hash.
  function openCategory(id: ProjectCategoryId) {
    if (readHash() === id) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else window.location.hash = id;
  }

  function exploreWork() {
    setFolderOpen(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    folderArea.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }

  // The link does not scroll when the address already ends with #about, so scroll here.
  function showAbout(event: MouseEvent<HTMLAnchorElement>) {
    if (window.location.hash !== "#about") return;
    event.preventDefault();
    document.getElementById("about")?.scrollIntoView();
  }

  return (
    <>
      <a
        href="#content"
        className="sr-only rounded-control bg-surface text-body focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-20 focus:px-4 focus:py-2 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Skip to content
      </a>

      <div className={`${styles.panel} rounded-card border border-line p-4 md:p-8`}>
        <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
          <Navigation />

          <section
            id="content"
            tabIndex={-1}
            className="grid flex-1 items-center gap-4 pt-8 pb-6 md:grid-cols-2 md:gap-6"
          >
            <div className="@container min-w-0">
              <p className={`${styles.eyebrow} text-caption font-bold text-accent`}>
                DESIGN · CONTENT · AI · WEB
              </p>
              <h1 className="my-6 font-display text-hero">
                Digital <span className="block text-accent">Specialist</span>
              </h1>
              <p className="mb-2 text-lead">Connecting creativity, technology and people.</p>
              <p className="max-w-reading text-body text-muted">
                I design visual and digital content, create multilingual materials and bring ideas to
                life with modern tools.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" compactOnMobile onClick={exploreWork}>
                  Explore My Work
                </Button>
                <Button size="lg" compactOnMobile variant="secondary" href="#about" onClick={showAbout}>
                  Learn More
                </Button>
              </div>
            </div>

            <div ref={folderArea}>
              <ProjectFolder
                open={folderOpen}
                onOpenChange={setFolderOpen}
                onCategorySelect={openCategory}
              />
            </div>
          </section>

          <section
            aria-label="Key achievements"
            className="grid grid-cols-3 gap-2 border-t border-line pt-8 pb-2 text-center md:gap-3"
          >
            <div>
              <p className="mb-3 font-display text-heading font-black text-accent md:text-stat">
                <AnimatedCounter value={45000} suffix="+" />
              </p>
              <p className="text-caption text-muted">
                <span translate="no">TikTok</span> &amp; <span translate="no">Instagram</span> followers
              </p>
            </div>
            <div>
              <p className="mb-3 font-display text-heading font-black text-accent md:text-stat">
                <AnimatedCounter value={1000000} suffix="+" />
              </p>
              <p className="text-caption text-muted">Monthly video views</p>
            </div>
            <div>
              <p className="mb-3 font-display text-heading font-black text-accent md:text-stat">
                <AnimatedCounter value={10} />
              </p>
              <p className="text-caption text-muted">Languages for content adaptation</p>
            </div>
          </section>
        </div>
      </div>

    </>
  );
}
