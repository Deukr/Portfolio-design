import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import flyer from "@/assets/selected-work/myturn-print.webp";
import website from "@/assets/selected-work/myturn-web.webp";
import { Button } from "./Button";
import { ImageLightbox, type ImageLightboxProps } from "./ImageLightbox";

const meta = {
  title: "Components/ImageLightbox",
  component: ImageLightbox,
  argTypes: {
    title: { control: "text" },
    images: { control: "object" },
    open: { control: false },
    index: { control: false },
    onIndexChange: { control: false },
    onClose: { control: false },
  },
  args: {
    title: "Print materials",
    images: [
      { src: flyer.src, width: flyer.width, height: flyer.height, alt: "Multilingual flyer", caption: "Flyer" },
      { src: website.src, width: website.width, height: website.height, alt: "Website of the campaign" },
    ],
    open: false,
    index: 0,
    onIndexChange: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof ImageLightbox>;

export default meta;
type Story = StoryObj<typeof meta>;

function LightboxDemo(args: ImageLightboxProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open large view</Button>
      <ImageLightbox
        {...args}
        open={open}
        index={index}
        onIndexChange={setIndex}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export const Playground: Story = {
  render: (args) => <LightboxDemo {...args} />,
};
