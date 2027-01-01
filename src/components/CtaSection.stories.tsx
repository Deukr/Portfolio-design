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
    title: "Let’s work",
    titleAccent: "together",
    description:
      "Interested in my approach to design? I’d love to discuss your next project or opportunity.",
    buttonLabel: "Get in touch",
    href: "#cta-example",
  },
} satisfies Meta<typeof CtaSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
