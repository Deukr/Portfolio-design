import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Contact } from "./Contact";
import { answers, serverAnswerArgType, type ServerAnswer } from "./contact.story-answers";

type PlaygroundArgs = {
  serverAnswer: ServerAnswer;
};

const meta = {
  title: "Sections/Contact",
  component: Contact as unknown as ComponentType<PlaygroundArgs>,
  argTypes: { serverAnswer: serverAnswerArgType },
  args: { serverAnswer: "success" },
  render: ({ serverAnswer }) => <Contact key={serverAnswer} action={answers[serverAnswer]} />,
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
