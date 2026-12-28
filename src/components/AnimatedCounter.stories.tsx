import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AnimatedCounter } from "./AnimatedCounter";

const meta = {
  title: "Components/AnimatedCounter",
  component: AnimatedCounter,
  argTypes: {
    value: { control: { type: "number", min: 0, step: 1 } },
    suffix: { control: "text" },
  },
  args: { value: 45000, suffix: "+" },
  render: (args) => (
    // A new key replays the animation when a control changes.
    <p className="font-display text-stat font-black text-accent">
      <AnimatedCounter key={`${args.value}${args.suffix}`} {...args} />
    </p>
  ),
} satisfies Meta<typeof AnimatedCounter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
