"use client";

import { useActionState, useEffect, useRef, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { FormAlert } from "@/components/FormAlert";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";
import { submitContact } from "./sections/contact.actions";
import type { ContactState, ContactValues } from "./sections/contact.validation";

export interface ContactFormProps {
  /** The server function the form calls. Replaced only in Storybook. */
  action?: typeof submitContact;
  /** The line about the reply time under the button. */
  showReplyNote?: boolean;
}

const fieldNames = ["name", "email", "message"] as const;

const initialState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
};

/**
 * The contact form with its sending states. The home page and the Contact page use it.
 * One per page: the field ids are fixed.
 */
export function ContactForm({ action = submitContact, showReplyNote = true }: ContactFormProps) {
  // A ref, not state: a second click can arrive before the next render.
  const sending = useRef(false);

  const [state, formAction, pending] = useActionState(
    async (previous: ContactState, formData: FormData): Promise<ContactState> => {
      try {
        return await action(previous, formData);
      } catch {
        // The server did not answer: keep what was typed.
        const read = (key: keyof ContactValues) => String(formData.get(key) ?? "");
        return {
          status: "failed",
          errors: {},
          values: { name: read("name"), email: read("email"), message: read("message") },
        };
      } finally {
        sending.current = false;
      }
    },
    initialState,
  );
  const { status, errors, values } = state;

  // After an answer with errors, focus moves to the first field that needs a fix.
  useEffect(() => {
    if (state.status !== "invalid") return;
    const first = fieldNames.find((name) => state.errors[name]);
    document.getElementById(`contact-${first}`)?.focus();
  }, [state]);

  function handleSubmit(event: FormEvent) {
    if (sending.current) event.preventDefault();
    else sending.current = true;
  }

  function field(name: keyof ContactValues) {
    return {
      id: `contact-${name}`,
      name,
      defaultValue: values[name],
      readOnly: pending,
      error: errors[name],
    };
  }

  return (
    <div className="min-w-0">
      {status !== "sent" && (
        <form
          noValidate
          action={formAction}
          onSubmit={handleSubmit}
          className="flex min-w-0 flex-col gap-4 rounded-card border border-line bg-surface p-4 md:p-6 lg:gap-6 lg:p-8"
        >
          <Input {...field("name")} label="Name" placeholder="Your name" autoComplete="name" />
          <Input
            {...field("email")}
            type="email"
            label="Email Address"
            placeholder="Your email address"
            autoComplete="email"
          />
          <Textarea
            {...field("message")}
            label="Tell me about your project"
            placeholder="Share your ideas and project details..."
            hint="Up to 1000 characters"
          />

          {/* Honeypot for bots: off screen, out of the tab order and hidden from screen readers. */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-hp-check">Do not fill in this field</label>
            <input id="contact-hp-check" name="hp_check" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {/* A grid stretches the button to the full width of the form. */}
          <div className="grid">
            <Button type="submit" size="lg" disabled={pending}>
              {pending ? "Sending..." : "Send Message"}
            </Button>
          </div>
          {showReplyNote && (
            <p className="text-center text-caption text-muted">I usually reply within 1–2 business days.</p>
          )}

          {status === "failed" && !pending && (
            <FormAlert tone="error" role="alert">
              Something went wrong. Please try again or contact me by email.
            </FormAlert>
          )}
        </form>
      )}

      {/* The live region is always on the page, so its new text is announced. */}
      <div role="status">
        {pending && <span className="sr-only">Sending...</span>}
        {status === "sent" && (
          <FormAlert tone="success">
            Thank you! Your message has been sent. I’ll get back to you soon.
          </FormAlert>
        )}
      </div>
    </div>
  );
}
