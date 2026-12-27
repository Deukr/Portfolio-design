import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./Input";

type PlaygroundArgs = {
  label: string;
  placeholder: string;
  defaultValue: string;
  disabled: boolean;
  hasError: boolean;
  error: string;
};

const meta = {
  title: "Components/Input",
  component: Input as unknown as ComponentType<PlaygroundArgs>,
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text", description: "Fill it in to see the filled state." },
    disabled: { control: "boolean" },
    hasError: { control: "boolean" },
    error: { control: "text" },
  },
  args: {
    label: "Name",
    placeholder: "Your name",
    defaultValue: "",
    disabled: false,
    hasError: false,
    error: "Please enter your name.",
  },
  render: ({ hasError, error, ...args }) => (
    // The key redraws the field when the value changes in Controls.
    <Input {...args} key={args.defaultValue} error={hasError ? error : undefined} />
  ),
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
