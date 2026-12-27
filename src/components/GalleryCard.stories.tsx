import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import cover from "@/assets/selected-work/myturn-print.webp";
import { GalleryCard } from "./GalleryCard";

const meta = {
  title: "Components/GalleryCard",
  component: GalleryCard,
  argTypes: {
    category: { control: "text" },
    description: { control: "text" },
    label: { control: "text" },
    cover: { control: false },
    onClick: { control: false },
  },
  args: {
    cover: <Image src={cover} alt="" sizes="200px" className="h-full w-auto object-contain" />,
    category: "Print Design",
    description: "Informational flyer for a social initiative.",
    label: "View project: MY TURN",
  },
  // Shows the card at the width it has in a row of three.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GalleryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
