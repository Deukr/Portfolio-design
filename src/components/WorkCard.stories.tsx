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
    // An imported image cannot be edited in Controls.
    cover: { control: false },
  },
  args: {
    cover,
    title: "Social Media Design",
    description: "Visual content and announcements for company social media.",
    href: "#projects",
  },
  // Shows the card at the width it has in a row of three.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
