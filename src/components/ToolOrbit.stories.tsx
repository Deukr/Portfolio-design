import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ToolOrbit } from "./ToolOrbit";

const meta = {
  title: "Components/ToolOrbit",
  component: ToolOrbit,
  argTypes: {
    expanded: { control: "boolean", description: "Taller composition on narrow screens." },
    paused: { control: "boolean", description: "Holds the tools still." },
    reducedMotion: { control: "boolean", description: "Static tools, as with the system setting." },
    children: { control: false },
  },
  args: { expanded: false, paused: false, reducedMotion: false },
} satisfies Meta<typeof ToolOrbit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
