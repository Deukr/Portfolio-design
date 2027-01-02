import Image from "next/image";
import { RevealWords } from "@/components/animations/RevealWords";
import portrait from "@/assets/about-portrait.jpg";

const textLink =
  "rounded-control text-accent underline hover:text-accent-hover active:text-text motion-safe:transition-feedback " +
  "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent";

/** The "About" section of the home page: a portrait with decorative frames, a short introduction and a link to the About page. */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid scroll-mt-8 items-center gap-8 md:grid-cols-2 lg:grid-cols-5"
    >
      {/* From lg the column is as tall as the text, so the frame lines up with it. */}
      <div data-reveal="fade" className="group relative mx-auto flex w-5/6 max-w-reading items-center px-6 py-6 lg:col-span-2 lg:w-full lg:self-stretch xl:w-5/6">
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
        <h2 data-reveal="title" id="about-title" className="mb-6 font-display text-display">
          <RevealWords text="Hi, I’m" />{" "}
          <span className="text-accent">
            <RevealWords text="Yuliya!" />
          </span>
        </h2>
        <p data-reveal="rise" className="max-w-reading text-body text-muted">
          I’m a Digital Specialist based in Erfurt, Germany, with over 15 years of professional
          experience in business, client relations, international education and social projects.
          Today, I bring this experience into visual design, social media, web content and AI
          technologies.
        </p>
        <p data-reveal="rise" className="mt-6 text-body">
          {/* A full load, not a client-side Link: with cacheComponents the home page stays hidden in
              the DOM after a transition, and the next Tab skips to the footer. */}
          {/* inline-block: the click area takes the full line height, at least 24px. */}
          <a href="/about" className={`inline-block ${textLink}`}>
            More about me
          </a>
        </p>
      </div>
    </section>
  );
}
