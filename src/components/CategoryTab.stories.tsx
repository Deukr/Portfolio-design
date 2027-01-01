import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CategoryTab } from "./CategoryTab";

const meta = {
  title: "Components/CategoryTab",
  component: CategoryTab,
  argTypes: {
    label: { control: "text" },
    shortLabel: { control: "text" },
    href: { control: "text" },
    active: { control: "boolean" },
  },
  args: {
    label: "UI/UX & Web Design",
    shortLabel: "UI/UX",
    href: "#ui-ux",
    active: false,
  },
  // Shows the tab at the width it has in a row of four.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CategoryTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
