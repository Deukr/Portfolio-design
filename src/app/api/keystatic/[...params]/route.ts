import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// Outside `npm run dev`, Keystatic throws in GitHub mode when its variables are missing,
// which would stop the build. Until they are set, the API only says so.
const isMissingVariables =
  config.storage.kind === "github" &&
  process.env.NODE_ENV !== "development" &&
  !(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
    process.env.KEYSTATIC_SECRET
  );

function notConfigured() {
  return new Response("Keystatic is not configured yet.", { status: 503 });
}

export const { GET, POST } = isMissingVariables
  ? { GET: notConfigured, POST: notConfigured }
  : makeRouteHandler({ config });
