import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, type ButtonSize, type ButtonVariant } from "./Button";

// One flat set of Controls for both forms of the component: button and link.
type PlaygroundArgs = {
  children: string;
  variant: ButtonVariant;
  size: ButtonSize;
  compactOnMobile: boolean;
  disabled: boolean;
  disabledReason: string;
  href: string;
  reloadDocument: boolean;
};

const meta = {
  title: "Components/Button",
  component: Button as unknown as ComponentType<PlaygroundArgs>,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    compactOnMobile: { control: "boolean" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    href: { control: "text", description: "Fill it in to render a link. A link has no disabled state." },
    reloadDocument: {
      control: "boolean",
      description: "Link only: load the target as a new document.",
    },
    children: { control: "text" },
  },
  args: {
    children: "Contact me",
    variant: "primary",
    size: "md",
    compactOnMobile: false,
    disabled: false,
    disabledReason: "Fill in the form to continue.",
    href: "",
    reloadDocument: false,
  },
  render: ({ href, reloadDocument, disabled, disabledReason, ...args }) =>
    href ? (
      <Button {...args} href={href} reloadDocument={reloadDocument} />
    ) : (
      <Button {...args} disabled={disabled} disabledReason={disabledReason} />
    ),
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
