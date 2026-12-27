export interface ContactValues {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export interface ContactState {
  status: "idle" | "invalid" | "failed" | "sent";
  errors: ContactErrors;
  /** What the person typed, so the fields keep it after the form is reset. */
  values: ContactValues;
}

const MESSAGE_LIMIT = 1000;

const sentState: ContactState = {
  status: "sent",
  errors: {},
  values: { name: "", email: "", message: "" },
};

/**
 * Checks the submitted form. Returns the final answer (errors, or "sent" for a bot),
 * or the trimmed message that is ready to be sent.
 */
export function checkContact(
  formData: FormData,
): { answer: ContactState } | { answer?: undefined; data: ContactValues; values: ContactValues } {
  const read = (key: string) => {
    const value = formData.get(key);
    // A submitted textarea has CRLF line breaks: count each one as a single character.
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  const values = { name: read("name"), email: read("email"), message: read("message") };

  // Honeypot: a bot gets the same answer as a person, and nothing happens.
  if (read("hp_check")) return { answer: sentState };

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Please enter a valid email address.";
  if (!message) errors.message = "Please tell me about your project.";
  else if (message.length > MESSAGE_LIMIT)
    errors.message = "Your message must be 1000 characters or fewer.";

  if (Object.keys(errors).length > 0) return { answer: { status: "invalid", errors, values } };
  return { data: { name, email, message }, values };
}
