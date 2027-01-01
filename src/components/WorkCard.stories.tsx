import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.jpg";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    href: { control: "text" },
    role: { control: "text" },
    year: { control: "number" },
    tags: { control: "object" },
    reloadDocument: { control: "boolean" },
    onAccent: { control: "boolean" },
    compact: { control: "boolean" },
    // An imported image cannot be edited in Controls.
    cover: { control: false },
  },
  args: {
    cover,
    title: "Social Media Design",
    role: "Graphic designer",
    year: 2026,
    tags: ["Social media", "Content creation"],
    description: "Visual content and announcements for company social media.",
    href: "#projects",
    reloadDocument: false,
    onAccent: false,
    compact: false,
  },
  // Shows the card at the width it has in a row of two.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
