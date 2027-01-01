/** The "Not found" content, the same composition as the built-in Next.js 404 page. */
export function NotFoundContent() {
  return (
    <main id="content" tabIndex={-1} className="flex min-h-screen items-center justify-center px-4">
      <h1 className="mr-4 border-r border-text/30 py-3 pr-6 text-heading">404</h1>
      <p className="text-caption">This page could not be found.</p>
    </main>
  );
}
