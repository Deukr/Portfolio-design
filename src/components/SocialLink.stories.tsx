import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLink } from "./SocialLink";

const meta = {
  title: "Components/SocialLink",
  component: SocialLink,
  argTypes: {
    network: { control: "inline-radio", options: ["tiktok", "instagram"] },
    href: { control: "text" },
  },
  args: { network: "tiktok", href: "https://www.tiktok.com/@yuliyacherepanova_music" },
} satisfies Meta<typeof SocialLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
