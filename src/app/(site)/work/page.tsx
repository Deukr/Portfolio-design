import { Suspense } from "react";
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
      <div className={`${layout.frame} px-4 pt-8 md:px-8`}>
        <div className="mx-auto max-w-page">
          {/* Announced when another tab is chosen. */}
          <header aria-live="polite" aria-atomic="true" className="mb-6">
            <h1 className="font-display text-stat font-black text-accent md:text-display">
              {active.title}
            </h1>
            <p className="mt-3 text-lead text-muted">{active.description}</p>
          </header>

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

      <div className="pt-section">
        <CtaSection
          id="work-cta"
          title="Let’s create"
          titleAccent="something together"
          description="Have a project in mind or looking for a creative digital specialist? I’d love to hear from you and explore how we can work together."
          buttonLabel="Get in touch"
          href="/contact"
        />
      </div>
    </main>
  );
}
