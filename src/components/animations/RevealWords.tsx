import { Fragment } from "react";

export interface RevealWordsProps {
  /** Plain text of a heading or of its part. */
  text: string;
}

/** Splits the text into words for an element marked `data-reveal="title"` inside `Reveal`. */
export function RevealWords({ text }: RevealWordsProps) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span data-reveal-word="" className="inline-block">
        {word}
      </span>
    </Fragment>
  ));
}
