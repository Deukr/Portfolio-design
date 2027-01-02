import { Fragment } from "react";

export interface IntroWordsProps {
  /** Plain text of a heading or of its part. */
  text: string;
}

/** Splits the text into words that rise one by one inside `Intro`. The line breaks stay as before. */
export function IntroWords({ text }: IntroWordsProps) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span data-intro-item="rise" className="inline-block">
        {word}
      </span>
    </Fragment>
  ));
}
