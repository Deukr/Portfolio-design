import { draftMode } from "next/headers";

/** The page to open after the exit: the public address of what was on screen. */
function returnPath(referer: string | null) {
  if (!referer || !URL.canParse(referer)) return "/";
  const { pathname, search } = new URL(referer);
  // Only a path of this site: "//host" would lead to another one.
  if (pathname.startsWith("//")) return "/";
  return pathname.replace(/^\/preview\/work\//, "/work/") + search;
}

/** "Exit preview". A draft then shows "Not found" again. */
export async function POST(request: Request) {
  (await draftMode()).disable();
  // A relative address keeps the host the visitor is on.
  return new Response(null, {
    status: 303,
    headers: { Location: returnPath(request.headers.get("referer")) },
  });
}
