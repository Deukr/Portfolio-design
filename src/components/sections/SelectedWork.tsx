"use client";

import Image from "next/image";
import { RevealWords } from "@/components/animations/RevealWords";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Dialog } from "@/components/Dialog";
import { FolderCard } from "@/components/FolderCard";
import { GalleryCard } from "@/components/GalleryCard";
import type { ProjectCategoryId } from "@/components/ProjectFolder";
import { categoryHref } from "@/lib/categories";
import { ProjectCoverArt } from "./ProjectCoverArt";
import { categories, projects, type Project } from "./selected-work.data";

const findCategory = (hash: string) => categories.find(({ id }) => `#${id}` === hash);

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/**
 * The "Selected work" section: four category folders and the gallery of one category.
 * The URL hash holds the open category (`#print`, `#ui-ux`, …), so other parts of the
 * page open a gallery by changing the hash.
 */
export function SelectedWork() {
  const [category, setCategory] = useState<ProjectCategoryId | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  // Kept after closing, so the dialog does not lose its content while it closes.
  const [project, setProject] = useState<Project>(projects[0]);
  const section = useRef<HTMLElement>(null);
  const galleryTitle = useRef<HTMLHeadingElement>(null);
  // Where to move focus after the view has changed.
  const pending = useRef<"gallery" | ProjectCategoryId | null>(null);

  useEffect(() => {
    function applyHash() {
      const { hash } = window.location;
      const found = findCategory(hash);
      if (found) {
        pending.current = "gallery";
        setCategory(found.id);
        // The same category can be chosen again: the state does not change then.
        requestAnimationFrame(showPending);
      } else if (hash === "" || hash === "#projects") {
        setCategory(null);
      }
    }

    function showPending() {
      if (pending.current !== "gallery" || !galleryTitle.current) return;
      pending.current = null;
      galleryTitle.current.focus({ preventScroll: true });
      section.current?.scrollIntoView({ block: "start", behavior: scrollBehavior() });
    }

    const frame = requestAnimationFrame(applyHash);
    window.addEventListener("hashchange", applyHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  // After going back, focus returns to the folder of the category that was open.
  useEffect(() => {
    const target = pending.current;
    if (category !== null || target === null || target === "gallery") return;
    pending.current = null;
    document.getElementById(`folder-${target}`)?.focus({ preventScroll: true });
    section.current?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }, [category]);

  function backToCategories() {
    pending.current = category;
    window.history.replaceState(null, "", "#projects");
    setCategory(null);
  }

  const current = categories.find(({ id }) => id === category);
  const visible = projects.filter((item) => category && item.categories.includes(category));

  return (
    <section ref={section} id="projects" aria-labelledby="projects-title" className="scroll-mt-4">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-6">
        <h2 data-reveal="title" id="projects-title" className="font-display text-stat font-black md:text-display">
          <RevealWords text="My" />{" "}
          <span className="text-accent">
            <RevealWords text="work" />
          </span>{" "}
          <RevealWords text="includes" />
        </h2>
        <p data-reveal="rise" className="max-w-reading text-body text-muted md:w-1/3">
          From print to digital — exploring design, technology and creative storytelling.
        </p>
      </header>

      {current ? (
        <div id="gallery" className="mt-8">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <Button variant="secondary" onClick={backToCategories}>
              Back to categories
            </Button>
            <h3
              ref={galleryTitle}
              tabIndex={-1}
              // Focused by script only, so screen readers announce the new view: no outline.
              className="font-display text-heading text-accent-hover outline-none md:text-stat"
            >
              {current.title}
            </h3>
          </div>

          <ul
            className={`mt-6 grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ${
              visible.length === 5 ? "xl:grid-cols-5" : ""
            }`}
          >
            {visible.map((item) => (
              <li key={item.id}>
                <GalleryCard
                  label={`View project: ${item.name}`}
                  category={item.label}
                  description={item.description}
                  cover={<ProjectCoverArt cover={item.cover} />}
                  onClick={() => {
                    setProject(item);
                    setDetailOpen(true);
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul aria-label="Project categories" className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {categories.map(({ id, title, description, tone }) => (
            <li key={id} data-reveal="item">
              <FolderCard
                id={`folder-${id}`}
                title={title}
                description={description}
                tone={tone}
                href={categoryHref(id)}
              />
            </li>
          ))}
        </ul>
      )}

      {/* A grid stretches the button to the full width below md. A full load keeps the
          keyboard focus order (cacheComponents). */}
      <div data-reveal="rise" className="mt-8 grid md:flex md:justify-center">
        <Button href="/work" variant="secondary" size="lg" reloadDocument>
          View all projects
        </Button>
      </div>

      <Dialog
        size="wide"
        open={detailOpen}
        title={project.name}
        onClose={() => setDetailOpen(false)}
      >
        <p className="text-caption font-bold text-accent-hover">{project.label}</p>
        <p className="mt-3 text-muted">{project.detail}</p>

        {project.links && (
          <ul className="mt-4 flex flex-wrap gap-3">
            {project.links.map(({ label, href }) => (
              <li key={href}>
                <Button href={href} target="_blank">
                  {label}<span className="sr-only"> (opens in a new tab)</span>
                </Button>
              </li>
            ))}
          </ul>
        )}

        {project.images.length > 0 && (
          <div
            className={`mt-6 grid items-start gap-3 ${
              project.images.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-reading"
            } ${project.phoneMockups ? "mx-auto lg:w-2/3" : ""}`}
          >
            {project.images.map(({ src, alt }) => (
              // unoptimized: the original file is shown, so small print stays sharp.
              <Image
                key={src.src}
                src={src}
                alt={alt}
                unoptimized
                className={`h-auto w-full ${project.phoneMockups ? "" : "rounded-control border border-line"}`}
              />
            ))}
          </div>
        )}
      </Dialog>
    </section>
  );
}
