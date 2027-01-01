import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import flyer from "@/assets/selected-work/myturn-print.webp";
import website from "@/assets/selected-work/myturn-web.webp";
import { Button } from "./Button";
import { ImageLightbox, type ImageLightboxProps } from "./ImageLightbox";

// A drawn page screenshot, 1440 × 4000: a long desktop page without a file in the project.
const page = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="4000" font-family="Arial" font-size="64">' +
    Array.from(
      { length: 10 },
      (_, row) =>
        `<rect y="${row * 400}" width="1440" height="400" fill="${row % 2 ? "white" : "gainsboro"}"/>` +
        `<text x="64" y="${row * 400 + 200}">Section ${row + 1}</text>`,
    ).join("") +
    "</svg>",
)}`;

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
      { src: page, width: 1440, height: 4000, alt: "Long desktop page", viewMode: "device", designWidth: 720 },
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
