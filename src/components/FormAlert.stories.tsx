import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormAlert } from "./FormAlert";

const meta = {
  title: "Components/FormAlert",
  component: FormAlert,
  argTypes: {
    tone: { control: "select", options: ["error", "success"] },
    title: { control: "text" },
    children: { control: "text" },
  },
  args: {
    tone: "error",
    title: "Please check the following fields:",
    children: "Please enter your name.",
  },
} satisfies Meta<typeof FormAlert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
