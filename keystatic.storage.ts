import type { Config } from "@keystatic/core";

/** Where Keystatic keeps the content. Used by the admin config and by src/proxy.ts. */
export const storage: Config["storage"] = { kind: "local" };
