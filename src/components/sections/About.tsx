"use client";

import Image from "next/image";
import portrait from "@/assets/about-portrait.jpg";
import { Button } from "@/components/Button";
import styles from "./About.module.css";

// The hash is what the Selected work section follows, so an open gallery closes too.
function exploreProjects() {
  if (window.location.hash === "#projects") {
    document.getElementById("projects")?.scrollIntoView();
  } else {
    window.location.hash = "projects";
  }
}

/** The "About" section: a portrait with decorative frames and a short introduction. */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid scroll-mt-8 items-center gap-8 md:grid-cols-2 lg:grid-cols-5"
    >
      {/* From lg the column is as tall as the text, so the frame lines up with it. */}
      <div className="group relative mx-auto flex w-5/6 max-w-reading items-center px-6 py-6 lg:col-span-2 lg:w-full lg:self-stretch xl:w-5/6">
        {/* Decorations: an outlined frame, a sparkle and a tinted sheet. They move on hover, the photo stays. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 inset-y-2 rotate-3 rounded-card border-2 border-accent/50 transition-transform duration-500 ease-out motion-reduce:transition-none motion-safe:group-hover:-rotate-2"
        />
        <div className="relative w-full">
          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-6 -rotate-3 rounded-card bg-accent-soft transition-transform duration-500 ease-out motion-reduce:transition-none motion-safe:group-hover:-rotate-6"
          />
          <Image
            src={portrait}
            alt="Portrait of Yuliya"
            sizes="(min-width: 768px) 340px, 75vw"
            className="relative aspect-portrait w-full rounded-card object-cover"
          />
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
          className="absolute -top-4 -right-6 size-16 text-accent/60 transition-transform duration-500 ease-out motion-reduce:transition-none motion-safe:group-hover:rotate-45"
        >
          <path d="M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11Z" />
        </svg>
      </div>

      <div className="min-w-0 lg:col-span-3">
        <p className={`${styles.eyebrow} text-caption font-bold text-accent`}>A LITTLE ABOUT ME</p>
        <h2 id="about-title" className="my-6 font-display text-display">
          Hi, I’m <span className="text-accent">Yuliya!</span>
        </h2>
        <p className="mb-4 text-heading">Creative by nature. Digital by choice.</p>
        <div className="flex flex-col gap-4 text-body text-muted">
          <p>
            I’m a digital specialist with{" "}
            <strong className="text-text">15+ years of professional experience</strong> in business,
            client relations, international education and social projects.
          </p>
          <p>
            Today, I combine my experience with{" "}
            <strong className="text-text">
              visual design, social media, web content and AI technologies.
            </strong>
          </p>
          <p>
            I enjoy bringing ideas to life, exploring new possibilities and creating digital
            experiences that connect with people.
          </p>
        </div>
        <div className="mt-8">
          <Button size="lg" onClick={exploreProjects}>
            Explore My Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
