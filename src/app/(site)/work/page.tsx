import { Suspense } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Intro } from "@/components/animations/Intro";
import { IntroWords } from "@/components/animations/IntroWords";
import { CategoryFolder } from "@/components/CategoryFolder";
import { CtaSection } from "@/components/CtaSection";
import { categories, categoryHref } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";
import { getPublishedWork } from "@/lib/work";
import layout from "../layout.module.css";
import { WorkGrid } from "./WorkGrid";

export const metadata = pageMetadata({ title: "Projects" });

/** The "Projects" page: the published cases of one category (`?category=`). */
export default function WorkPage({ searchParams }: PageProps<"/work">) {
  // The category is known only for a request, so this part is rendered after the shell.
  return (
    <Suspense fallback={<main id="content" tabIndex={-1} className="min-h-screen" />}>
      <Projects searchParams={searchParams} />
    </Suspense>
  );
}

async function Projects({ searchParams }: Pick<PageProps<"/work">, "searchParams">) {
  const { category } = await searchParams;
  const cases = await getPublishedWork();
  // Without a known category: the first one that has something to show.
  const active =
    categories.find(({ id }) => id === category) ??
    categories.find(({ id }) => cases.some((item) => item.category === id)) ??
    categories[0];
  const visible = cases.filter((item) => item.category === active.id);

  return (
    <main id="content" tabIndex={-1}>
      <Reveal>
        <Intro>
          <div className={`${layout.frame} px-4 pt-8 md:px-8`}>
            <div className="mx-auto max-w-page">
              {/* Announced when another tab is chosen. */}
              <header aria-live="polite" aria-atomic="true" className="mb-6">
                <h1 className="font-display text-stat font-black text-accent md:text-display">
                  <IntroWords key={active.id} text={active.title} />
                </h1>
                <p data-intro-item="rise" className="mt-3 text-lead text-muted">{active.description}</p>
              </header>

              <div data-intro-item="rise">
                <CategoryFolder
                  aria-label="Project categories"
                  activeId={active.id}
                  items={categories.map(({ id, title, shortTitle }) => ({
                    id,
                    label: title,
                    shortLabel: shortTitle,
                    href: categoryHref(id),
                  }))}
                >
                  {/* Keeps the heading levels in order: the cards have h3 titles. */}
                  <h2 className="sr-only">Projects in this category</h2>
                  {visible.length > 0 ? (
                    <WorkGrid cases={visible} onAccent compact />
                  ) : (
                    <p className="rounded-card bg-surface p-6 text-center text-body text-muted md:p-8">
                      No published projects in this category yet.
                    </p>
                  )}
                </CategoryFolder>
              </div>
            </div>
          </div>
        </Intro>

        <div className="pt-section">
          <CtaSection
            id="work-cta"
            title="Let’s work"
            titleAccent="together"
            description="Interested in my approach to design? I’d love to discuss your next project or opportunity."
            buttonLabel="Get in touch"
            href="/contact"
          />
        </div>
      </Reveal>
    </main>
  );
}
