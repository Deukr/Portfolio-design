import { NextResponse, type NextRequest } from "next/server";
import { storage } from "../keystatic.storage";
import { canPreview, tokenCookie } from "./lib/preview-access";

// Filled in by next.config.ts at build time.
const publishedWork = (process.env.PUBLISHED_WORK_SLUGS ?? "").split(",");

/**
 * Runs only for the published site; `npm run dev` is not affected.
 *
 * `/work/<slug>`: with `cacheComponents` a `notFound()` in the page comes after the status 200
 * is sent, so a draft or unknown address is answered here, before anything is rendered.
 *
 * `/preview/work/<slug>`: for the same reason the status 404 for a visitor is set here. The
 * page checks the access again, together with the value of the Preview mode cookie.
 *
 * `/keystatic`: local mode has no sign-in, so the admin and its API are not served.
 * Another storage kind turns this block off.
 */
export async function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next();

  const { pathname } = request.nextUrl;
  // No route has this address, so the site's 404 page answers with the status 404.
  const notFound = () => NextResponse.rewrite(new URL("/work-not-found/page", request.url));

  if (pathname.startsWith("/preview/work/")) {
    const allowed =
      request.cookies.has("__prerender_bypass") &&
      (await canPreview(request.cookies.get(tokenCookie)?.value));
    return allowed ? NextResponse.next() : notFound();
  }

  if (pathname.startsWith("/work/")) {
    const slug = pathname.slice("/work/".length).replace(/\/$/, "");
    if (publishedWork.includes(slug)) return NextResponse.next();
    return notFound();
  }

  if (storage.kind === "local") return new NextResponse("Not found", { status: 404 });
  return NextResponse.next();
}

export const config = {
  matcher: ["/work/:slug", "/preview/work/:slug", "/keystatic/:path*", "/api/keystatic/:path*"],
};
