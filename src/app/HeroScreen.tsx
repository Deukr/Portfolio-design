"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Dialog } from "@/components/Dialog";
import { Navigation } from "@/components/Navigation";
import { ProjectFolder } from "@/components/ProjectFolder";
import styles from "./page.module.css";

// Placeholder texts from the mockup until the real sections are built (see docs/site-plan.html).
const views = {
  about: {
    title: "About",
    text: "Digital Specialist — design, digital content, AI and organizational skills. Erfurt, Germany.",
  },
  skills: {
    title: "Skills",
    text: "Canva, Figma, ChatGPT, Claude, Leonardo AI, Grok. Currently learning WordPress, Elementor and Motion Design.",
  },
  contact: { title: "Contact", text: "Contact details will be added later." },
  cv: { title: "View CV", text: "The CV will be linked here when the PDF is added." },
  "social-media": {
    title: "Social Media Design",
    text: "Professional projects: visual content and announcements for company social media.",
  },
  print: {
    title: "Print Design",
    text: "Professional projects: multilingual flyers, informational materials and print preparation.",
  },
  "ui-ux": {
    title: "UI/UX & Web Design",
    text: "Study projects: landing pages, website redesign and mobile app design.",
  },
  "ai-content": {
    title: "AI & Content Creation",
    text: "Self-initiated educational content projects on TikTok and Instagram using AI tools.",
  },
};

type ViewId = keyof typeof views;

const folderViews: ViewId[] = ["social-media", "print", "ui-ux", "ai-content"];

const isView = (key: string): key is ViewId => Object.hasOwn(views, key);

const readHash = () => window.location.hash.slice(1);

function replaceHash(hash: string) {
  window.history.replaceState(null, "", window.location.pathname + window.location.search + hash);
}

export function HeroScreen() {
  const [folderOpen, setFolderOpen] = useState(false);
  const [view, setView] = useState<ViewId | null>(null);
  // Kept after closing, so the dialog does not lose its text while it closes.
  const [shownView, setShownView] = useState<ViewId>("about");
  const folderArea = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // The URL hash mirrors the UI state, so every view can be linked and reopened.
  useEffect(() => {
    function applyHash() {
      const key = readHash();
      if (key === "projects" || (isView(key) && folderViews.includes(key))) setFolderOpen(true);
      if (!isView(key)) {
        setView(null);
        return;
      }
      opener.current = document.activeElement as HTMLElement | null;
      setShownView(key);
      setView(key);
    }

    const frame = requestAnimationFrame(applyHash);
    window.addEventListener("hashchange", applyHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  function toggleFolder(open: boolean) {
    setFolderOpen(open);
    replaceHash(open ? "#projects" : "");
  }

  function exploreWork() {
    toggleFolder(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    folderArea.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }

  function openView(id: ViewId) {
    window.location.hash = id;
  }

  function handleDialogClose() {
    setView(null);
    if (isView(readHash())) replaceHash(folderOpen ? "#projects" : "");
    // The browser restores focus itself. If the opener is hidden (mobile menu), use the Menu button.
    requestAnimationFrame(() => {
      // A hidden link can still be reported as focused at this moment.
      const active = document.activeElement;
      if (active && active !== document.body && active.checkVisibility()) return;
      const target = opener.current?.checkVisibility()
        ? opener.current
        : document.querySelector<HTMLElement>("header button[aria-controls]");
      target?.focus();
    });
  }

  return (
    <>
      <a
        href="#content"
        className="sr-only rounded-control bg-surface text-body focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-20 focus:px-4 focus:py-2 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Skip to content
      </a>

      <main className={`${styles.panel} rounded-card border border-line p-4 md:p-8`}>
        <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
          <Navigation />

          <section
            id="content"
            tabIndex={-1}
            className="grid flex-1 items-center gap-4 pt-8 pb-6 md:grid-cols-2 md:gap-6"
          >
            <div>
              <p className={`${styles.eyebrow} text-caption font-bold text-accent`}>
                DESIGN · CONTENT · AI · WEB
              </p>
              <h1 className="my-6 text-display text-balance lg:whitespace-nowrap">
                Digital <span className="block text-accent lg:inline">Specialist</span>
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
                <Button size="lg" compactOnMobile variant="secondary" onClick={() => openView("cv")}>
                  View CV
                </Button>
              </div>
            </div>

            <div id="projects" ref={folderArea}>
              <ProjectFolder open={folderOpen} onOpenChange={toggleFolder} onCategorySelect={openView} />
            </div>
          </section>

          <section
            aria-label="Key achievements"
            className="grid grid-cols-3 gap-2 border-t border-line pt-8 pb-2 text-center md:gap-3"
          >
            <div>
              <p className="mb-3 text-heading text-accent md:text-stat">45K+</p>
              <p className="text-caption text-muted">
                Followers across <span translate="no">TikTok</span> &amp;{" "}
                <span translate="no">Instagram</span>
              </p>
            </div>
            <div>
              <p className="mb-3 text-heading text-accent md:text-stat">1M+</p>
              <p className="text-caption text-muted">Monthly video views</p>
            </div>
            <div>
              <p className="mb-3 text-heading text-accent md:text-stat">10</p>
              <p className="text-caption text-muted">Languages for visual material adaptation</p>
            </div>
          </section>
        </div>
      </main>

      <Dialog open={view !== null} title={views[shownView].title} onClose={handleDialogClose}>
        <p>{views[shownView].text}</p>
      </Dialog>
    </>
  );
}
