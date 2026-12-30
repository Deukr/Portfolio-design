import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Below 1024px (`lg`) the links are in a menu opened by the Menu button.",
      },
    },
  },
  argTypes: {
    activeItem: {
      control: "select",
      options: [undefined, "home", "about", "projects", "skills", "contact"],
      description: "The active item. Leave empty for none.",
    },
    "aria-label": { control: "text" },
    logoHref: { control: "text", description: "Makes the logo a link. Leave empty for plain text." },
    onItemSelect: {
      control: false,
      description: "In this story it calls `event.preventDefault()`, so the preview stays in Storybook.",
    },
  },
  args: {
    activeItem: "home",
    "aria-label": "Main",
    logoHref: "",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: ({ logoHref, ...args }) => (
    <Navigation
      {...args}
      logoHref={logoHref || undefined}
      // The links point to the site's home page, which is not part of Storybook.
      onItemSelect={(_, event) => event.preventDefault()}
    />
  ),
};
