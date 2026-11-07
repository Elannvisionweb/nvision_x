import { Words } from "./Words";

type Props = {
  index: string;
  label: string;
  title: string;
  intro?: React.ReactNode;
  id?: string;
  className?: string;
  titleClassName?: string;
  /** Text colour for the eyebrow (defaults to inherit). */
  eyebrowClassName?: string;
  layout?: "stack" | "split";
};

/** Section eyebrow (index + label) and headline with a word-by-word reveal. */
export default function SectionHeader({
  index,
  label,
  title,
  intro,
  id,
  className = "",
  titleClassName = "",
  eyebrowClassName = "",
  layout = "stack",
}: Props) {
  const heading = (
    <h2 id={id} data-reveal="words" className={`h-section ${titleClassName}`}>
      <Words text={title} />
    </h2>
  );

  if (layout === "split") {
    return (
      <div className={`grid gap-8 lg:grid-cols-12 lg:gap-12 ${className}`}>
        <div className="lg:col-span-7">
          <p data-reveal="" className={`eyebrow ${eyebrowClassName}`}>
            <span className="eyebrow-index">{index}</span>
            {label}
          </p>
          <div className="mt-6">{heading}</div>
        </div>
        {intro ? (
          <div data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="lead self-end lg:col-span-5">
            {intro}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className={className}>
      <p data-reveal="" className={`eyebrow ${eyebrowClassName}`}>
        <span className="eyebrow-index">{index}</span>
        {label}
      </p>
      <div className="mt-6">{heading}</div>
      {intro ? (
        <div data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="lead mt-6 max-w-3xl">
          {intro}
        </div>
      ) : null}
    </div>
  );
}
