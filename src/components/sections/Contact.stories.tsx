import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Contact } from "./Contact";
import type { submitContact } from "./contact.actions";
import { checkContact } from "./contact.validation";

type PlaygroundArgs = {
  serverAnswer: "success" | "failure" | "never";
};

const wait = () => new Promise((resolve) => setTimeout(resolve, 1000));

const answers: Record<PlaygroundArgs["serverAnswer"], typeof submitContact> = {
  // The same checks as on the server, but nothing is sent from Storybook.
  success: async (_previous, formData) => {
    await wait();
    const empty = { name: "", email: "", message: "" };
    return checkContact(formData).answer ?? { status: "sent", errors: {}, values: empty };
  },
  failure: async () => {
    await wait();
    throw new Error("No answer from the server.");
  },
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
  render: ({ serverAnswer }) => <Contact key={serverAnswer} action={answers[serverAnswer]} />,
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
