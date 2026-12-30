import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLink } from "./SocialLink";

const meta = {
  title: "Components/SocialLink",
  component: SocialLink,
  argTypes: {
    network: {
      control: "inline-radio",
      options: ["tiktok", "instagram", "email", "linkedin", "behance"],
    },
    href: { control: "text" },
    showLabel: { control: "boolean" },
  },
  args: { network: "tiktok", href: "https://www.tiktok.com/@yuliyacherepanova_music", showLabel: false },
} satisfies Meta<typeof SocialLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
