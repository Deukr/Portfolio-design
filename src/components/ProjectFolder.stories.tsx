import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProjectFolder, type ProjectFolderProps } from "./ProjectFolder";

const meta = {
  title: "Components/ProjectFolder",
  component: ProjectFolder,
  argTypes: {
    open: { control: "boolean", description: "Open or closed folder. Changing it remounts the story and replays the entrance animation." },
    onOpenChange: { control: false },
    onCategorySelect: { control: false },
  },
  args: {
    open: false,
    onOpenChange: () => {},
  },
} satisfies Meta<typeof ProjectFolder>;

export default meta;
type Story = StoryObj<typeof meta>;

// The folder stays clickable in the story; the `open` control resets it.
function FolderDemo(args: ProjectFolderProps) {
  const [open, setOpen] = useState(args.open);
  return <ProjectFolder {...args} open={open} onOpenChange={setOpen} />;
}

export const Playground: Story = {
  render: (args) => <FolderDemo key={String(args.open)} {...args} />,
};
