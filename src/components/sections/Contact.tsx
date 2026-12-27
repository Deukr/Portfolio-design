"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, type FormEvent, type MouseEvent } from "react";
import illustration from "@/assets/contact-phone.png";
import { Button } from "@/components/Button";
import { FormAlert } from "@/components/FormAlert";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";
import { submitContact } from "./contact.actions";
import type { ContactState, ContactValues } from "./contact.validation";
import styles from "./Contact.module.css";

interface ContactProps {
  /** The server function the form calls. Replaced only in Storybook. */
  action?: typeof submitContact;
}

const fieldNames = ["name", "email", "message"] as const;

const initialState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
};

/** The "Contact" section: an invitation with an illustration and the contact form. */
export function Contact({ action = submitContact }: ContactProps) {
  // A ref, not state: a second click can arrive before the next render.
  const sending = useRef(false);
  const summary = useRef<HTMLDivElement>(null);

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
  const failed = fieldNames.filter((name) => errors[name]);

  // Every answer with errors moves focus to the summary.
  useEffect(() => {
    if (state.status === "invalid") summary.current?.focus();
  }, [state]);

  function handleSubmit(event: FormEvent) {
    if (sending.current) event.preventDefault();
    else sending.current = true;
  }

  function focusField(event: MouseEvent, name: keyof ContactValues) {
    event.preventDefault();
    document.getElementById(`contact-${name}`)?.focus();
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grid scroll-mt-8 items-center gap-6 md:grid-cols-2 lg:gap-8"
    >
      <div className="min-w-0">
        <p className={`${styles.eyebrow} text-caption font-bold text-accent`}>
          AVAILABLE FOR FREELANCE PROJECTS
        </p>
        <h2 id="contact-title" className="my-6 text-display">
          Let’s work <span className="block text-accent">together!</span>
        </h2>
        <p className="max-w-reading text-body text-muted">
          Have a project in mind? I’d love to hear about it. Fill out the form below, and I’ll get
          back to you to discuss the details.
        </p>
        <div className="mx-auto mt-6 w-2/3 max-w-reading md:mx-0 md:w-5/6 lg:w-2/3">
          <Image
            src={illustration}
            alt=""
            sizes="(min-width: 768px) 400px, 65vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      <div className="min-w-0">
        {status !== "sent" && (
          <form
            noValidate
            action={formAction}
            onSubmit={handleSubmit}
            className="flex min-w-0 flex-col gap-4 rounded-card border border-line bg-surface p-4 md:p-6 lg:gap-6 lg:p-8"
          >
            {failed.length > 0 && (
              <FormAlert
                ref={summary}
                tone="error"
                role="alert"
                tabIndex={-1}
                title="Please check the following fields:"
              >
                <ul>
                  {failed.map((name) => (
                    <li key={name}>
                      <a
                        href={`#contact-${name}`}
                        onClick={(event) => focusField(event, name)}
                        className="underline outline-offset-4 hover:no-underline focus-visible:outline-3 focus-visible:outline-accent"
                      >
                        {errors[name]}
                      </a>
                    </li>
                  ))}
                </ul>
              </FormAlert>
            )}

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
            <p className="text-center text-caption text-muted">I aim to reply within 1–2 business days.</p>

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
    </section>
  );
}
