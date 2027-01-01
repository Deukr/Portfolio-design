import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { canPreview, tokenCookie } from "@/lib/preview-access";

/** The "Preview" link of the admin: turns the Preview mode on and opens the case. */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Not found", { status: 404 });

  if (!(await canPreview((await cookies()).get(tokenCookie)?.value))) {
    return new Response("Sign in to the admin at /keystatic, then open Preview again.", {
      status: 401,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  (await draftMode()).enable();
  redirect(`/preview/work/${slug}`);
}
