import { Fragment } from "react";

/**
 * Splits text into words wrapped for the masked "rise" reveal
 * (pair with a parent that has data-reveal="words").
 */
export function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="rw">
            <span style={{ "--w": i + offset } as React.CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Splits text into words whose opacity is scrubbed by scroll position
 * (pair with a parent that has data-scroll and data-scrub).
 */
export function ScrubWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="sw" style={{ "--k": i, "--n": words.length } as React.CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
