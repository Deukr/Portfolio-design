import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactForm } from "./ContactForm";
import { answers, serverAnswerArgType, type ServerAnswer } from "./sections/contact.story-answers";

type PlaygroundArgs = {
  serverAnswer: ServerAnswer;
  showReplyNote: boolean;
};

const meta = {
  title: "Components/ContactForm",
  component: ContactForm as unknown as ComponentType<PlaygroundArgs>,
  argTypes: { serverAnswer: serverAnswerArgType, showReplyNote: { control: "boolean" } },
  args: { serverAnswer: "success", showReplyNote: true },
  render: ({ serverAnswer, showReplyNote }) => (
    <ContactForm key={serverAnswer} action={answers[serverAnswer]} showReplyNote={showReplyNote} />
  ),
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
