import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea } from "./Textarea";

type PlaygroundArgs = {
  label: string;
  placeholder: string;
  hint: string;
  defaultValue: string;
  disabled: boolean;
  hasError: boolean;
  error: string;
};

const meta = {
  title: "Components/Textarea",
  component: Textarea as unknown as ComponentType<PlaygroundArgs>,
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    hint: { control: "text" },
    defaultValue: { control: "text", description: "Fill it in to see the filled state." },
    disabled: { control: "boolean" },
    hasError: { control: "boolean" },
    error: { control: "text" },
  },
  args: {
    label: "Tell me about your project",
    placeholder: "Share your ideas and project details...",
    hint: "Up to 1000 characters",
    defaultValue: "",
    disabled: false,
    hasError: false,
    error: "Please tell me about your project.",
  },
  render: ({ hasError, error, ...args }) => (
    // The key redraws the field when the value changes in Controls.
    <Textarea {...args} key={args.defaultValue} error={hasError ? error : undefined} />
  ),
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
