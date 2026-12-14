import Placeholder, { EventDate } from "../ui/Placeholder";
import PixelEdge from "../ui/PixelEdge";
import SectionHeader from "../ui/SectionHeader";
import { schedule } from "@/content/copy";
import { placeholders } from "@/content/site";

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;

/**
 * Programme timeline. The line fills with scroll progress (`--sp` from
 * MotionRuntime) and each stop lights up as the line reaches it.
 * Timings stay as placeholders until the schedule is approved.
 */
export default function Schedule() {
  const n = schedule.items.length;
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="theme-dark grain relative bg-ink py-24 text-cloud sm:py-32">
      <PixelEdge color="var(--color-ink)" seed={39} />
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              id="schedule-title"
              index="11"
              label="Programme"
              title={schedule.title}
              eyebrowClassName="text-cloud/70"
              intro={<p className="text-cloud/80">{schedule.intro}</p>}
            />
            <p data-reveal="" style={css({ "--i": 3 })} className="mt-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-cloud/60">
              Date <EventDate tone="lime" />
            </p>
          </div>
        </div>

        <ol
          data-scroll=""
          className="timeline relative lg:col-span-7"
          style={css({ "--n": n })}
          aria-label="Flow of the day"
        >
          <span aria-hidden="true" className="absolute bottom-6 left-[1.1875rem] top-6 w-0.5 rounded-full bg-cloud/12" />
          <span
            aria-hidden="true"
            className="timeline-fill absolute bottom-6 left-[1.1875rem] top-6 w-0.5 origin-top rounded-full bg-violet"
          />
          {schedule.items.map((item, i) => (
            <li key={item} className="relative grid grid-cols-[2.5rem_1fr] gap-5 sm:gap-8" style={css({ "--k": i + 0.5 })}>
              <span aria-hidden="true" className="relative z-10 mt-6 grid size-10 place-items-center rounded-full bg-ink ring-2 ring-cloud/15">
                <span className="timeline-node absolute inset-1 rounded-full bg-lime ring-2 ring-violet" />
                <span className="timeline-num relative font-mono text-[0.6875rem] font-semibold">{i + 1}</span>
              </span>
              <div
                data-reveal=""
                className="flex flex-col gap-2 border-b border-cloud/10 py-6 sm:flex-row sm:items-center sm:gap-8"
              >
                <Placeholder className="w-fit flex-none text-sm text-cloud/70">
                  {placeholders.time}
                </Placeholder>
                <span className="text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-tight tracking-[-0.03em]">{item}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
