import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Contact } from "./Contact";

type PlaygroundArgs = {
  serverAnswer: "success" | "failure" | "never";
};

const answers: Record<PlaygroundArgs["serverAnswer"], () => Promise<void>> = {
  success: () => new Promise((resolve) => setTimeout(resolve, 1000)),
  failure: () => new Promise((_, reject) => setTimeout(reject, 1000)),
  never: () => new Promise(() => {}),
};

const meta = {
  title: "Sections/Contact",
  component: Contact as unknown as ComponentType<PlaygroundArgs>,
  argTypes: {
    serverAnswer: {
      control: "select",
      options: ["success", "failure", "never"],
      description: "Imitated server answer. `never` keeps the Sending... state.",
    },
  },
  args: { serverAnswer: "success" },
  render: ({ serverAnswer }) => <Contact key={serverAnswer} send={answers[serverAnswer]} />,
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
