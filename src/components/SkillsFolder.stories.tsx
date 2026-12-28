import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SkillsFolder, type SkillsFolderProps } from "./SkillsFolder";

const meta = {
  title: "Components/SkillsFolder",
  component: SkillsFolder,
  argTypes: {
    open: { control: "boolean", description: "Closed folder, or open folder with draggable skills." },
    reducedMotion: { control: "boolean", description: "Static version without physics or transitions." },
    onOpenChange: { control: false },
    onDraggingChange: { control: false },
  },
  args: {
    open: false,
    reducedMotion: false,
    onOpenChange: () => {},
  },
} satisfies Meta<typeof SkillsFolder>;

export default meta;
type Story = StoryObj<typeof meta>;

// The folder stays clickable in the story; the `open` control resets it.
function FolderDemo(args: SkillsFolderProps) {
  const [open, setOpen] = useState(args.open);
  return (
    <div className="h-screen">
      <SkillsFolder {...args} open={open} onOpenChange={setOpen} />
    </div>
  );
}

export const Playground: Story = {
  render: (args) => <FolderDemo key={String(args.open)} {...args} />,
};
