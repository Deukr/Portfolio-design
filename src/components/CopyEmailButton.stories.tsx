import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CopyEmailButton } from "./CopyEmailButton";

const meta = {
  title: "Components/CopyEmailButton",
  component: CopyEmailButton,
  argTypes: { email: { control: "text" } },
  args: { email: "minide028@gmail.com" },
} satisfies Meta<typeof CopyEmailButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
