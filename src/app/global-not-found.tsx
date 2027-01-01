import type { Metadata } from "next";
import { NotFoundContent } from "./(site)/NotFoundContent";
import { SiteShell } from "./(site)/SiteShell";

export const metadata: Metadata = {
  title: "404: This page could not be found",
};

/** Unknown addresses: the site has no single root layout, so the page brings its own shell. */
export default function GlobalNotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
