"use client";

import { useRef, useState, type MouseEvent } from "react";
import { Intro } from "@/components/animations/Intro";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Button } from "@/components/Button";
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
    <div className={`${styles.panel} ${styles.underHeader} rounded-card border border-line p-4 md:p-8`}>
      <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
        <Intro>
          <section
            id="content"
            tabIndex={-1}
            className="grid flex-1 items-center gap-4 pt-8 pb-6 md:grid-cols-2 md:gap-6"
          >
            <div className="@container min-w-0">
              <p data-intro-item="fade" className={`${styles.eyebrow} text-caption font-bold text-accent`}>
                DESIGN · CONTENT · AI · WEB
              </p>
              <h1 className="my-6 font-display text-hero md:mt-4 md:mb-8">
                <span data-intro-item="rise" className={`${styles.titleFirst} inline-block`}>
                  Digital
                </span>{" "}
                <span data-intro-item="rise" className={`${styles.titleSecond} block text-accent`}>
                  Specialist
                </span>
              </h1>
              <p data-intro-item="rise" className="mb-2 text-lead">Connecting creativity, technology and people.</p>
              <p data-intro-item="rise" className="max-w-reading text-body text-muted">
                I design visual and digital content, create multilingual materials and bring ideas to
                life with modern tools.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button data-intro-item="rise" size="lg" compactOnMobile onClick={exploreWork}>
                  Explore My Work
                </Button>
                <Button data-intro-item="rise" size="lg" compactOnMobile variant="secondary" href="#about" onClick={showAbout}>
                  Learn More
                </Button>
              </div>
            </div>

            <div ref={folderArea} data-intro-item="rise" className="md:relative md:left-4 lg:left-8">
              <ProjectFolder
                open={folderOpen}
                onOpenChange={setFolderOpen}
                onCategorySelect={openCategory}
              />
            </div>
          </section>
        </Intro>

        <section
          id="achievements"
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
  );
}
