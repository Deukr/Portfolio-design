import { Intro } from "@/components/animations/Intro";
import { Reveal } from "@/components/animations/Reveal";
import { IntroWords } from "@/components/animations/IntroWords";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SocialLink, type SocialNetwork } from "@/components/SocialLink";
import { pageMetadata } from "@/lib/seo";
import styles from "../page.module.css";

export const metadata = pageMetadata({ title: "Contact" });

// The same gradient panel as on the About page.
const panel = `${styles.panel} ${styles.compact} rounded-card border border-line px-4 py-8 md:px-8`;

// Heading levels: h1 > h2 > h3 on every screen width.
const h2 = "font-display text-heading md:text-stat";

const email = "minide028@gmail.com";

const channels: { network: SocialNetwork; href: string }[] = [
  { network: "email", href: `mailto:${email}` },
  { network: "linkedin", href: "https://www.linkedin.com/in/yuliya-cherepanova" },
  { network: "behance", href: "https://www.behance.net/cherepanov40ce" },
];

/** The "Contact" page. The header and the footer come from the root layout. */
export default function ContactPage() {
  return (
    <main id="content" tabIndex={-1}>
      <Reveal>
        <Intro>
          <div className={panel}>
            {/* The same grid as the Contact section of the home page: text on the left, the form on the right. */}
            <div className="mx-auto grid w-full max-w-page items-center gap-6 md:grid-cols-2 lg:gap-8">
              <div className="flex w-full min-w-0 max-w-reading flex-col gap-8 justify-self-center">
                <section id="contact-intro" aria-labelledby="contact-intro-title" className="scroll-mt-8">
                  <h1
                    id="contact-intro-title"
                    className="mb-6 font-display text-stat font-black text-accent md:text-display"
                  >
                    <IntroWords text="Contact" />
                  </h1>
                  <div className="flex max-w-reading flex-col gap-4 text-body text-muted">
                    <p data-intro-item="rise">
                      I’d love to hear from you. Whether you have a project in mind, a career opportunity
                      or an idea for collaboration, feel free to get in touch.
                    </p>
                    <p data-intro-item="rise">I usually respond within 1–2 business days.</p>
                  </div>
                </section>

                <section
                  id="contact-channels"
                  aria-labelledby="contact-channels-title"
                  className="flex scroll-mt-8 flex-col gap-6"
                >
                  <h2 id="contact-channels-title" className={h2}>
                    <IntroWords text="Get in" />{" "}
                    <span className="text-accent">
                      <IntroWords text="touch" />
                    </span>
                  </h2>
                  <p data-intro-item="rise" className="max-w-reading text-body text-muted">
                    Feel free to reach out or connect with me on social media.
                  </p>
                  <ul className="flex flex-wrap gap-6">
                    {channels.map(({ network, href }) => (
                      <li key={network} data-intro-item="rise">
                        <SocialLink network={network} href={href} showLabel />
                      </li>
                    ))}
                  </ul>
                  {/* The address in text with its copy button. On a narrow column the button wraps under it. */}
                  <div data-intro-item="rise" data-reveal="rise" className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${email}`}
                      className="rounded-control py-2 text-body break-all text-accent underline outline-offset-4 hover:text-accent-hover active:text-text motion-safe:transition-feedback focus-visible:outline-3 focus-visible:outline-accent"
                    >
                      {email}
                    </a>
                    <CopyEmailButton email={email} />
                  </div>
                </section>
              </div>

              <section data-intro-item="rise" data-reveal="rise" id="contact-form" aria-labelledby="contact-form-title" className="w-full min-w-0 max-w-reading scroll-mt-8 justify-self-center">
                {/* Not shown, as on the home page the form stands alone; screen readers still hear it. */}
                <h2 id="contact-form-title" className="sr-only">
                  Send me a message
                </h2>
                <ContactForm showReplyNote={false} />
              </section>
            </div>
          </div>
        </Intro>
      </Reveal>
    </main>
  );
}
