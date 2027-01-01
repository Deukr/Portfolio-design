// Who may see drafts. Also used by src/proxy.ts, so it imports nothing heavy.
import { repo, storage } from "../../keystatic.storage";

/** The cookie Keystatic sets after the sign-in with GitHub. */
export const tokenCookie = "keystatic-gh-access-token";

/**
 * True when the signed-in GitHub user may write to the repository of the site.
 * Local storage has no sign-in, so it is allowed only in `npm run dev`.
 */
export async function canPreview(token: string | undefined): Promise<boolean> {
  if (storage.kind === "local") return process.env.NODE_ENV === "development";
  if (!token) return false;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    if (!response.ok) return false;
    const data: { permissions?: { push?: boolean } } = await response.json();
    return data.permissions?.push === true;
  } catch {
    return false;
  }
}
