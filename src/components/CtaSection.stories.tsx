import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CtaSection } from "./CtaSection";

const meta = {
  title: "Components/CtaSection",
  component: CtaSection,
  argTypes: {
    id: { control: "text" },
    title: { control: "text" },
    titleAccent: { control: "text" },
    description: { control: "text" },
    buttonLabel: { control: "text" },
    href: { control: "text" },
  },
  args: {
    id: "work-cta",
    title: "Let’s create",
    titleAccent: "something together",
    description:
      "Have a project in mind or looking for a creative digital specialist? I’d love to hear from you and explore how we can work together.",
    buttonLabel: "Get in touch",
    href: "#cta-example",
  },
} satisfies Meta<typeof CtaSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
