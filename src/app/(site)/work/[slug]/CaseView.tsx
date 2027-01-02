import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { RevealWords } from "@/components/animations/RevealWords";
import { Intro } from "@/components/animations/Intro";
import { IntroWords } from "@/components/animations/IntroWords";
import { Button } from "@/components/Button";
import { categoryHref } from "@/lib/categories";
import { isPreviewImage } from "@/lib/preview-path";
import type { WorkCase, WorkSummary } from "@/lib/work";
import layout from "../../layout.module.css";
import { WorkGrid } from "../WorkGrid";
import { CaseText } from "./CaseText";

/** One case: header (title, cover and information), text and the other projects. Also used by the Preview mode. */
export function CaseView({ work, others }: { work: WorkCase; others: WorkSummary[] }) {
  return (
    <main id="content" tabIndex={-1}>
      <Reveal>
        <div className={`${layout.frame} px-4 pt-8 md:px-8`}>
          <div className="mx-auto flex max-w-page flex-col gap-section">
            <article className="flex w-full flex-col gap-8">
              <Intro>
                <header className="flex flex-col gap-8">
                  <h1 className="font-display text-stat font-black">
                    <IntroWords text={work.title} />
                  </h1>
                  {/* From lg: two columns like a two-column gallery of the text (ImageGallery, gap-4),
                      so the cover is never wider than a picture there. */}
                  <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-4">
                    <div data-intro-item="reveal" className="min-w-0">
                      <Image
                        src={work.cover.src}
                        alt={work.coverAlt}
                        width={work.cover.width}
                        height={work.cover.height}
                        sizes="(min-width: 1280px) 592px, (min-width: 1024px) 50vw, 100vw"
                        preload
                        unoptimized={isPreviewImage(work.cover.src)}
                        className="h-auto w-full rounded-card"
                      />
                    </div>
                    <div className="flex min-w-0 flex-col items-start gap-4 lg:pl-4">
                      <p data-intro-item="rise" data-reveal="rise" className="text-lead text-muted">{work.summary}</p>
                      {work.tags.length > 0 && (
                        <ul data-intro-item="rise" data-reveal="rise" aria-label="Tags" className="flex flex-wrap gap-2">
                          {work.tags.map((tag) => (
                            <li key={tag} className="rounded-control border border-line bg-surface px-3 py-2 text-caption text-muted">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                      <p data-intro-item="rise" data-reveal="rise" className="text-caption text-muted">{work.role}</p>
                      <p data-intro-item="rise" data-reveal="rise" className="text-caption text-muted">Year: {work.year}</p>
                    </div>
                  </div>
                </header>
              </Intro>

              <CaseText content={work.content} />

              <div>
                {/* A full load keeps the keyboard focus order (cacheComponents). */}
                <Button href={categoryHref(work.category)} reloadDocument>
                  <span aria-hidden="true" className="mr-2">
                    ←
                  </span>
                  Back to projects
                </Button>
              </div>
            </article>

            {others.length > 0 && (
              <section aria-labelledby="other-projects-title">
                <h2 data-reveal="title" id="other-projects-title" className="mb-8 font-display text-heading">
                  <RevealWords text="Other" />{" "}
                  <span className="text-accent">
                    <RevealWords text="projects" />
                  </span>
                </h2>
                <WorkGrid cases={others} />
              </section>
            )}
          </div>
        </div>
      </Reveal>
    </main>
  );
}
