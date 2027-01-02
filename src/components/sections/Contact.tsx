import Image from "next/image";
import { RevealWords } from "@/components/animations/RevealWords";
import illustration from "@/assets/contact-phone.png";
import { ContactForm, type ContactFormProps } from "@/components/ContactForm";
import styles from "./Contact.module.css";

/** The "Contact" section: an invitation with an illustration and the contact form. */
export function Contact({ action }: ContactFormProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grid scroll-mt-8 items-center gap-6 md:grid-cols-2 lg:gap-8"
    >
      <div className="min-w-0">
        <p data-reveal="rise" className={`${styles.eyebrow} text-caption font-bold text-accent`}>
          OPEN FOR NEW OPPORTUNITIES
        </p>
        <h2 data-reveal="title" id="contact-title" className="my-6 font-display text-display">
          <RevealWords text="Let’s work" />{" "}
          <span className="block text-accent">
            <RevealWords text="together!" />
          </span>
        </h2>
        <p data-reveal="rise" className="max-w-reading text-body text-muted">
          I’m open to career opportunities with companies and creative agencies, as well as freelance
          projects. Whether you’re a recruiter, a potential client, or someone with a creative idea —
          I’d love to hear from you.
        </p>
        <div data-reveal="fade" className="mx-auto mt-6 w-2/3 max-w-reading md:mx-0 md:w-5/6 lg:w-2/3">
          <Image
            src={illustration}
            alt=""
            sizes="(min-width: 768px) 400px, 65vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      <div data-reveal="rise" className="min-w-0">
        <ContactForm action={action} />
        <p className="mt-4 text-center text-caption text-muted">
          Prefer another way to get in touch? Visit my{" "}
          {/* A full load, as for "More about me": keyboard focus starts from the top. */}
          <a
            href="/contact"
            className="rounded-control text-accent underline outline-offset-4 hover:text-accent-hover active:text-text motion-safe:transition-feedback focus-visible:outline-3 focus-visible:outline-accent"
          >
            contact page
          </a>
          .
        </p>
      </div>
    </section>
  );
}
