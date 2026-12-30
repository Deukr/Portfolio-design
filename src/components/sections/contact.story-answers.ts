import type { submitContact } from "./contact.actions";
import { checkContact } from "./contact.validation";

/** Imitated server answers for the Storybook stories of the contact form. */
export type ServerAnswer = "success" | "failure" | "never";

const wait = () => new Promise((resolve) => setTimeout(resolve, 1000));

export const answers: Record<ServerAnswer, typeof submitContact> = {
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

export const serverAnswerArgType = {
  control: "select",
  options: ["success", "failure", "never"],
  description: "Imitated server answer. `never` keeps the Sending... state.",
} as const;
