"use server";

import { checkContact, type ContactState, type ContactValues } from "./contact.validation";

// Resend's test sender. It delivers only to the address of the Resend account owner.
const DEFAULT_FROM = "Portfolio <onboarding@resend.dev>";

/** Sends the message through the Resend API. Throws unless Resend accepts it. */
async function sendEmail({ name, email, message }: ContactValues) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY) throw new Error("RESEND_API_KEY is not set.");
  if (!CONTACT_TO_EMAIL) throw new Error("CONTACT_TO_EMAIL is not set.");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL || DEFAULT_FROM,
      to: [CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `Portfolio contact form: ${name.replace(/\s+/g, " ")}`,
      // Plain text only, so nothing typed into the form is treated as HTML.
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  }
}

/** Checks the contact form and sends it by email. */
export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const checked = checkContact(formData);
  if (checked.answer) return checked.answer;

  try {
    await sendEmail(checked.data);
  } catch (error) {
    // Only for the server log: the visitor sees the general error text.
    console.error("Contact form:", error instanceof Error ? error.message : error);
    return { status: "failed", errors: {}, values: checked.values };
  }
  return { status: "sent", errors: {}, values: { name: "", email: "", message: "" } };
}
