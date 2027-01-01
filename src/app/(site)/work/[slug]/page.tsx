import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getPublishedCase, getPublishedWork } from "@/lib/work";
import { CaseView } from "./CaseView";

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

/** One published case. */
export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getPublishedCase(slug);
  if (!work) notFound();

  const others = (await getPublishedWork()).filter((item) => item.slug !== slug);

  return <CaseView work={work} others={others} />;
}
