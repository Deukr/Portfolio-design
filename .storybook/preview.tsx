import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { arimo } from "../src/app/fonts";
import "../src/app/globals.css";

// Як у layout: клас шрифту на <html>, щоб він діяв і в історіях, і на docs.
document.documentElement.classList.add(arimo.variable);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 font-sans text-text">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
