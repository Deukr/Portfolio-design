import { defineMain } from "@storybook/nextjs-vite/node";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = fileURLToPath(new URL("../public", import.meta.url));

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  // Storybook is built into public/storybook, so it must not copy public/ into
  // itself. The Vite builder adds public/ by default; drop only that entry and
  // keep Storybook's own static files (fonts, favicon).
  staticDirs: (dirs = []) =>
    dirs.filter(
      (dir) => typeof dir === "string" || resolve(dir.from) !== publicDir,
    ),
  // Next.js wires up Tailwind itself; Storybook (Vite) needs this plugin.
  viteFinal: async (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    return config;
  },
});
