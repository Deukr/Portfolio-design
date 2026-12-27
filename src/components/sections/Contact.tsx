"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import illustration from "@/assets/contact-phone.png";
import { Button } from "@/components/Button";
import { FormAlert } from "@/components/FormAlert";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";
import styles from "./Contact.module.css";

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  /** Honeypot: people never see this field, so a filled value means a bot. */
  website: string;
}

interface ContactProps {
  /** Resolves only when the server has confirmed that the message was sent. */
  send?: (data: ContactMessage) => Promise<void>;
}

// Sending is not connected yet: never report success without a server.
async function notConnected(): Promise<void> {
  throw new Error("Sending is not connected yet.");
}

const MESSAGE_LIMIT = 1000;
const fieldNames = ["name", "email", "message"] as const;
type FieldName = (typeof fieldNames)[number];
type Errors = Partial<Record<FieldName, string>>;

function validate({ name, email, message }: ContactMessage): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!message.trim()) errors.message = "Please tell me about your project.";
  else if (message.length > MESSAGE_LIMIT)
    errors.message = "Your message must be 1000 characters or fewer.";
  return errors;
}

const empty: ContactMessage = { name: "", email: "", message: "", website: "" };

/** The "Contact" section: an invitation with an illustration and the contact form. */
export function Contact({ send = notConnected }: ContactProps) {
  const [values, setValues] = useState(empty);
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  // A ref, not state: a second click can arrive before the next render.
  const sending = useRef(false);
  const summary = useRef<HTMLDivElement>(null);

  const errors = attempted ? validate(values) : {};
  const failed = fieldNames.filter((name) => errors[name]);
  const busy = status === "sending";

  function field(name: keyof ContactMessage) {
    return {
      id: `contact-${name}`,
      name,
      value: values[name],
      readOnly: busy,
      onChange: (event: { target: { value: string } }) => {
        const { value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        if (!sending.current) setStatus("idle");
      },
    };
  }

  function focusField(event: MouseEvent, name: FieldName) {
    event.preventDefault();
    document.getElementById(`contact-${name}`)?.focus();
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending.current) return;
    setAttempted(true);
    setStatus("idle");
    if (Object.keys(validate(values)).length > 0) {
      // The summary appears with the next render.
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      await send(values);
      setValues(empty);
      setAttempted(false);
      setStatus("sent");
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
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

      <form
        noValidate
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

        <Input {...field("name")} label="Name" placeholder="Your name" autoComplete="name" required error={errors.name} />
        <Input
          {...field("email")}
          type="email"
          label="Email Address"
          placeholder="Your email address"
          autoComplete="email"
          required
          error={errors.email}
        />
        <Textarea
          {...field("message")}
          label="Tell me about your project"
          placeholder="Share your ideas and project details..."
          hint="Up to 1000 characters"
          required
          error={errors.message}
        />

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input {...field("website")} type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {/* A grid stretches the button to the full width of the form. */}
        <div className="grid">
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? "Sending..." : "Send Message"}
          </Button>
        </div>
        <p className="text-center text-caption text-muted">I aim to reply within 1–2 business days.</p>

        {/* The live region is always on the page, so its new text is announced. */}
        <div role="status" className="empty:hidden">
          {busy && <span className="sr-only">Sending...</span>}
          {status === "sent" && (
            <FormAlert tone="success">
              Thank you! Your message has been sent. I’ll get back to you soon.
            </FormAlert>
          )}
        </div>
        {status === "failed" && (
          <FormAlert tone="error" role="alert">
            Something went wrong. Please try again or contact me by email.
          </FormAlert>
        )}
      </form>
    </section>
  );
}
