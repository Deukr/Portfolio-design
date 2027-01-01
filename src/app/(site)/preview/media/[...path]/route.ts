import { cookies, draftMode } from "next/headers";
import { readRepoFile } from "@/lib/preview";
import { canPreview, tokenCookie } from "@/lib/preview-access";

const types: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
};

const notFound = () =>
  new Response("Not found", { status: 404, headers: { "Cache-Control": "private, no-store" } });

/** A picture of a previewed case, read from GitHub: it may not be deployed yet. */
export async function GET(_request: Request, context: RouteContext<"/preview/media/[...path]">) {
  const { isEnabled } = await draftMode();
  const token = (await cookies()).get(tokenCookie)?.value;
  if (!isEnabled || !token || !(await canPreview(token))) return notFound();

  const file = (await context.params).path.join("/");
  // Only pictures of the cases, never another file of the repository.
  const match = /^images\/work\/[a-z0-9-]+\/[^/\\]+\.(webp|jpe?g|png)$/i.exec(file);
  if (!match) return notFound();

  const bytes = await readRepoFile(`public/${file}`, token);
  if (!bytes) return notFound();

  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": types[match[1].toLowerCase()],
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
