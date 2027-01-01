import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import flyer from "@/assets/selected-work/myturn-print.webp";
import front from "@/assets/selected-work/peace-ambassadors-front.jpg";
import back from "@/assets/selected-work/peace-ambassadors-back.jpg";
import website from "@/assets/selected-work/myturn-web.webp";
import { ImageGallery } from "./ImageGallery";

const picture = ({ src, width, height }: { src: string; width: number; height: number }) => ({
  src,
  width,
  height,
});

const meta = {
  title: "Components/ImageGallery",
  component: ImageGallery,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    columns: { control: "inline-radio", options: [2, 3, 4] },
    width: { control: "inline-radio", options: ["full", "medium", "compact"] },
    ratio: { control: "inline-radio", options: ["cover", "portrait", "illustration"] },
    // `wholeImage` and `caption` are set for each image.
    images: { control: "object" },
  },
  args: {
    title: "Print materials",
    description: "Flyers and a website of one campaign.",
    columns: 3,
    width: "full",
    ratio: "cover",
    images: [
      { ...picture(flyer), alt: "Multilingual flyer", caption: "Flyer, cropped preview" },
      { ...picture(front), alt: "Front side of a leaflet", caption: "Whole image", wholeImage: true },
      { ...picture(back), alt: "Back side of a leaflet" },
      { ...picture(website), alt: "Website of the campaign" },
    ],
  },
} satisfies Meta<typeof ImageGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
