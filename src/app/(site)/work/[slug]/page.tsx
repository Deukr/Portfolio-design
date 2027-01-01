import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { categoryHref } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";
import { getPublishedCase, getPublishedWork } from "@/lib/work";
import layout from "../../layout.module.css";
import { WorkGrid } from "../WorkGrid";
import { CaseText } from "./CaseText";

// The page waits for its address, so a navigation into it may block. This also keeps the
// dev check for instant navigation from reporting `await params` and `notFound()`.
export const instant = false;

export async function generateStaticParams() {
  const cases = await getPublishedWork();
  // Cache Components needs at least one address. Without published cases it is a "Not found" one.
  if (cases.length === 0) return [{ slug: "no-published-cases" }];
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getPublishedCase(slug);
  // A draft or unknown address: the page answers "Not found" with the site's metadata.
  if (!work) return {};

  const { title, summary, ogImage } = work;
  return pageMetadata({
    title,
    description: summary,
    // Without its own sharing image the case gets the common one.
    image: ogImage ? { url: ogImage.src, width: ogImage.width, height: ogImage.height } : undefined,
  });
}

/** One case: header, cover, text and the other projects. */
export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getPublishedCase(slug);
  if (!work) notFound();

  const others = (await getPublishedWork()).filter((item) => item.slug !== slug);

  return (
    <main id="content" tabIndex={-1}>
      <div className={`${layout.frame} px-4 pt-8 md:px-8`}>
        <div className="mx-auto flex max-w-page flex-col gap-section">
          <article className="flex w-full flex-col gap-8">
            <header className="flex flex-col items-start gap-4">
              <h1 className="font-display text-stat font-black">{work.title}</h1>
              <p className="text-caption text-muted">
                {work.role} · {work.year}
              </p>
              {work.tags.length > 0 && (
                <ul aria-label="Tags" className="flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <li key={tag} className="rounded-control border border-line bg-surface px-3 py-2 text-caption text-muted">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-lead text-muted">{work.summary}</p>
            </header>

            <Image
              src={work.cover.src}
              alt={work.coverAlt}
              width={work.cover.width}
              height={work.cover.height}
              sizes="(min-width: 1280px) 1200px, 100vw"
              preload
              className="h-auto w-full rounded-card"
            />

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
              <h2 id="other-projects-title" className="mb-8 font-display text-heading">
                Other <span className="text-accent">projects</span>
              </h2>
              <WorkGrid cases={others} />
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
