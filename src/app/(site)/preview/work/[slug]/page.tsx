import type { Metadata } from "next";
import { cookies, draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { getPreviewCase } from "@/lib/preview";
import { canPreview, tokenCookie } from "@/lib/preview-access";
import { pageMetadata } from "@/lib/seo";
import { getPublishedWork } from "@/lib/work";
import { CaseView } from "../../../work/[slug]/CaseView";

// Rendered for each request: nothing of a draft may be prerendered or cached.
export const instant = false;

export const metadata: Metadata = {
  ...pageMetadata({ title: "Preview" }),
  robots: { index: false, follow: false },
};

/** One case as it is saved now, for the editor only. */
export default async function PreviewCasePage({ params }: PageProps<"/preview/work/[slug]">) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const token = (await cookies()).get(tokenCookie)?.value;
  if (!isEnabled || !(await canPreview(token))) notFound();

  const work = await getPreviewCase(slug, token);
  if (!work) notFound();

  const others = (await getPublishedWork()).filter((item) => item.slug !== slug);

  return <CaseView work={work} others={others} />;
}
