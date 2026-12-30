import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FolderTabs } from "./FolderTabs";

const meta = {
  title: "Components/FolderTabs",
  component: FolderTabs,
  argTypes: {
    items: { control: "object" },
    "aria-label": { control: "text" },
  },
  args: {
    "aria-label": "Professional experience",
    items: [
      {
        label: "Role",
        title: "Current role",
        text: "I currently work as a Digital Specialist at Private Akademie für Interkulturelle Bildung und Soziales gGmbH.",
      },
      {
        label: "Experience",
        title: "Professional background",
        text: "With over 15 years of professional experience in business, client relations, international education and social projects, I bring a broader perspective to digital work.",
      },
    ],
  },
} satisfies Meta<typeof FolderTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
