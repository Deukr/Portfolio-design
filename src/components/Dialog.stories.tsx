import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";
import { Dialog, type DialogProps } from "./Dialog";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  argTypes: {
    title: { control: "text" },
    children: { control: "text" },
    open: { control: false },
    onClose: { control: false },
    size: { control: "inline-radio", options: ["reading", "wide"] },
  },
  args: {
    title: "Contact",
    children: "Contact details will be added later.",
    open: false,
    size: "reading",
    onClose: () => {},
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

function DialogDemo(args: DialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog {...args} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export const Playground: Story = {
  render: (args) => <DialogDemo {...args} />,
};
