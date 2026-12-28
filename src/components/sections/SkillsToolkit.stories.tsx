import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SkillsToolkit } from "./SkillsToolkit";

const meta = {
  title: "Sections/SkillsToolkit",
  component: SkillsToolkit,
  argTypes: {
    defaultOpen: { control: "boolean", description: "Starts with the folder open." },
    reducedMotion: { control: "boolean", description: "Version with the animation turned off." },
  },
  args: { defaultOpen: false, reducedMotion: false },
  // The key restarts the section when a control changes.
  render: (args) => <SkillsToolkit key={String(args.defaultOpen)} {...args} />,
} satisfies Meta<typeof SkillsToolkit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Open: Story = { args: { defaultOpen: true } };

export const Mobile: Story = { globals: { viewport: { value: "mobile2" } } };

export const ReducedMotion: Story = { args: { defaultOpen: true, reducedMotion: true } };
