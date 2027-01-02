import { RevealWords } from "./animations/RevealWords";
import { Button } from "./Button";
import { sectionTitleClasses, softPanelClasses } from "./panel";

export interface CtaSectionProps {
  /** `id` of the section; the heading gets `<id>-title`. */
  id: string;
  /** Start of the heading, in the main text color. */
  title: string;
  /** End of the heading, in the accent color. A space is added before it. */
  titleAccent: string;
  /** Paragraph under the heading. */
  description: string;
  /** Text of the button. */
  buttonLabel: string;
  /** Address of the page the button leads to. */
  href: string;
}

/**
 * Closing invitation of a page: a gradient panel with a heading, a paragraph and a link button.
 * See the Docs page for structure, tokens and usage.
 */
export function CtaSection({ id, title, titleAccent, description, buttonLabel, href }: CtaSectionProps) {
  const titleId = `${id}-title`;

  return (
    <div className={softPanelClasses}>
      <section id={id} aria-labelledby={titleId} className="mx-auto w-full max-w-page text-center">
        <h2 data-reveal="title" id={titleId} className={sectionTitleClasses}>
          <RevealWords text={title} />{" "}
          <span className="text-accent">
            <RevealWords text={titleAccent} />
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-reading text-body text-muted">{description}</p>
        {/* A grid stretches the button to the full width below md. */}
        <div className="mt-6 grid md:flex md:justify-center">
          {/* A full load: a client-side transition keeps this page hidden in the DOM
              (cacheComponents), and the next Tab after it skips to the footer. */}
          <Button href={href} size="lg" reloadDocument>
            {buttonLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}
