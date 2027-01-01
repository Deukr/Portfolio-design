import type { Config } from "@keystatic/core";

// The published site always works through GitHub. `npm run dev` uses the local files,
// unless it is started with NEXT_PUBLIC_KEYSTATIC_GITHUB=1 (to create the GitHub App).
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

/** Where Keystatic keeps the content. Used by the admin config and by src/proxy.ts. */
export const storage: Config["storage"] = useGitHub
  ? { kind: "github", repo: "Deukr/Portfolio-design" }
  : { kind: "local" };
