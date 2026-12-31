import Link from "next/link";
import { campClayton, getCampClaytonSchedule } from "@/data/summerDaycare";

/**
 * Current Camp Clayton week, pulled from the same calendar as /camp-waco.
 * No photo here: a week only gets pictures that were taken during that theme.
 */
export function HomeCampWeek() {
  const schedule = getCampClaytonSchedule();
  const theme = schedule.current ?? schedule.next;
  const eyebrow = schedule.current
    ? "This week at Camp Clayton"
    : theme
      ? "Up next at Camp Clayton"
      : "Camp Clayton";

  return (
    <section
      aria-labelledby="home-camp-week"
      className="border-b border-border bg-cream"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 sm:py-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow tracking-[0.22em]">{eyebrow}</p>
          <h2
            id="home-camp-week"
            className="heading mt-2 text-[clamp(1.75rem,3vw,2.35rem)]"
          >
            {theme ? theme.name : "Themed dog daycare in Waco"}
          </h2>
          {theme ? (
            <>
              <p className="mt-2 text-sm font-medium tracking-wide text-label-muted">
                {theme.dateRange}
              </p>
              <p className="dek mt-3 max-w-xl text-[15px]">{theme.blurb}</p>
            </>
          ) : (
            <p className="dek mt-3 max-w-xl text-[15px]">
              Camp Clayton is themed dog daycare in Waco.
            </p>
          )}
          <p className="mt-3 text-sm text-bark-soft">
            {campClayton.bookingRateLine}. Holidays and peak dates are included
            in the day rate.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/camp-waco" className="btn-pill btn-sage px-7 py-3">
            See Camp Clayton
          </Link>
          <a
            href={campClayton.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium tracking-[0.16em] text-wag-sage uppercase underline decoration-border underline-offset-4 hover:text-rose-deep hover:decoration-rose-deep"
          >
            Book a day on Rover
          </a>
        </div>
      </div>
    </section>
  );
}
