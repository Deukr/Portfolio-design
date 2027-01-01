import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import flyer from "@/assets/selected-work/myturn-print.webp";
import { ImageWithText } from "./ImageWithText";

const meta = {
  title: "Components/ImageWithText",
  component: ImageWithText,
  argTypes: {
    title: { control: "text" },
    alt: { control: "text" },
    imagePosition: { control: "inline-radio", options: ["left", "right"] },
    viewMode: { control: "select", options: ["auto", "window", "width", "device", "actual"] },
    designWidth: { control: "number" },
    // An imported image and formatted text cannot be edited in Controls.
    image: { control: false },
    children: { control: false },
  },
  args: {
    image: { src: flyer.src, width: flyer.width, height: flyer.height },
    alt: "Multilingual flyer",
    title: "Design approach",
    imagePosition: "left",
    viewMode: "auto",
    children: (
      <>
        <p>A clear hierarchy helps readers find the dates and the address first.</p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Three languages</li>
          <li>One visual system</li>
        </ul>
      </>
    ),
  },
} satisfies Meta<typeof ImageWithText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
