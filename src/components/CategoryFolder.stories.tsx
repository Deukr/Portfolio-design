import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { categories } from "@/lib/categories";
import { CategoryFolder } from "./CategoryFolder";

const meta = {
  title: "Components/CategoryFolder",
  component: CategoryFolder,
  argTypes: {
    activeId: { control: "select", options: categories.map(({ id }) => id) },
    "aria-label": { control: "text" },
    items: { control: false },
    children: { control: false },
  },
  args: {
    items: categories.map(({ id, title, shortTitle }) => ({
      id,
      label: title,
      shortLabel: shortTitle,
      href: `#${id}`,
    })),
    activeId: "ui-ux",
    "aria-label": "Project categories",
    children: (
      <p className="rounded-card bg-surface p-6 text-center text-body text-muted md:p-8">
        No published projects in this category yet.
      </p>
    ),
  },
} satisfies Meta<typeof CategoryFolder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
