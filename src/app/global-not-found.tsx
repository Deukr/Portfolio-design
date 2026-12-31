import type { Metadata } from "next";
import { SiteShell } from "./(site)/SiteShell";

export const metadata: Metadata = {
  title: "404: This page could not be found",
};

/** Unknown addresses: the site has no single root layout, so the page brings its own shell. */
export default function GlobalNotFound() {
  return (
    <SiteShell>
      {/* The same composition as the built-in Next.js 404 page. */}
      <main id="content" tabIndex={-1} className="flex min-h-screen items-center justify-center px-4">
        <h1 className="mr-4 border-r border-text/30 py-3 pr-6 text-heading">404</h1>
        <p className="text-caption">This page could not be found.</p>
      </main>
    </SiteShell>
  );
}
