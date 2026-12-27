import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowBadge } from "./ArrowBadge";

const meta = {
  title: "Components/ArrowBadge",
  component: ArrowBadge,
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "lg"] },
    tone: { control: "inline-radio", options: ["accent", "accent-hover"] },
    active: { control: "boolean" },
  },
  args: { size: "sm", tone: "accent", active: false },
  // The badge reacts to its group: hover the frame to see the filled state.
  decorators: [
    (Story) => (
      <div className="group inline-flex rounded-card border border-line bg-surface p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ArrowBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
