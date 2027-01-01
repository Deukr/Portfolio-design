import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FolderCard } from "./FolderCard";

const meta = {
  title: "Components/FolderCard",
  component: FolderCard,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    tone: { control: "inline-radio", options: ["accent", "tint", "deep", "soft"] },
    href: { control: "text" },
    onClick: { control: false },
  },
  args: {
    title: "Print Design",
    description: "Flyers, editorial layouts and multilingual visual materials.",
    tone: "accent",
    href: "",
  },
  // Shows the folder at the width it has in a row of four.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FolderCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
