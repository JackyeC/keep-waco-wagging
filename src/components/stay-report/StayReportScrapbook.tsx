"use client";

import { useState } from "react";
import {
  holidayCare,
  photoPlaceholders,
  stayReportClosings,
  stayReportVariantLabels,
  type StayReportVariant,
} from "@/data/holidaySchedule";
import { cn } from "@/lib/utils";

const variants: StayReportVariant[] = [
  "everyday",
  "thanksgiving",
  "christmas",
  "hanukkah",
];

const scrapbookSlots = photoPlaceholders.filter(
  (placeholder) => placeholder.page === "Go-home scrapbook",
);

function Polaroid({
  slot,
  need,
  tilt,
}: {
  slot: string;
  need: string;
  tilt: string;
}) {
  return (
    <figure
      className={cn(
        "bg-soft-cream px-3 pt-3 pb-4 shadow-[0_10px_24px_rgba(58,54,44,0.08)]",
        tilt,
      )}
    >
      <div className="flex aspect-[4/5] flex-col items-center justify-center border-2 border-dashed border-rose/50 bg-cream px-3 text-center">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-rose-deep uppercase">
          Placeholder
        </p>
        <p className="mt-2 font-display text-[1.05rem] font-semibold text-serif-ink">
          {slot}
        </p>
      </div>
      <figcaption className="mt-2 text-center text-[11.5px] leading-snug text-label-muted">
        {need}
      </figcaption>
    </figure>
  );
}

export function StayReportScrapbook() {
  const [variant, setVariant] = useState<StayReportVariant>("christmas");
  const closing = stayReportClosings[variant];

  return (
    <div>
      <div className="flex flex-wrap gap-2 print:hidden" role="tablist" aria-label="Holiday closing">
        {variants.map((item) => {
          const selected = item === variant;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setVariant(item)}
              className={cn(
                "btn-pill px-4 py-2.5",
                selected ? "btn-sage" : "btn-rose-outline",
              )}
            >
              {stayReportVariantLabels[item]}
            </button>
          );
        })}
      </div>

      <article className="mt-6 rounded-[28px] border border-border bg-soft-cream px-5 py-7 shadow-[0_16px_40px_rgba(58,54,44,0.06)] sm:px-8 sm:py-9">
        <p className="text-center text-[11px] font-medium tracking-[0.22em] text-label-muted uppercase">
          Keep Waco Wagging · Camp Waco
        </p>
        <h2 className="mt-2 text-center font-display text-[clamp(2rem,4vw,2.8rem)] font-medium text-serif-ink">
          Go-home <span className="font-script text-rose">scrapbook</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-[14.5px] leading-relaxed text-body-muted">
          A note to send home with [Dog]. Fill every bracket before it leaves
          the house. Photo boxes stay empty until a real photo from this stay
          is in them.
        </p>

        <div className="mt-6 border-y border-border py-4 text-center">
          <p className="text-[11px] tracking-[0.16em] text-label-muted uppercase">This stay was for</p>
          <p className="mt-1 font-script text-[2.4rem] leading-none text-rose">[Dog]</p>
          <p className="mt-2 text-[13px] text-label-muted">[Dates of the stay]</p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {scrapbookSlots.map((placeholder, index) => (
            <Polaroid
              key={placeholder.id}
              slot={placeholder.slot}
              need={placeholder.need}
              tilt={index === 1 ? "sm:rotate-1" : index === 2 ? "sm:-rotate-1" : "sm:rotate-[-1.5deg]"}
            />
          ))}
        </div>

        <dl className="mt-8 space-y-4">
          {[
            ["Favorite friend", "[Friend, or leave this line blank]"],
            ["Favorite spot", "[The spot they kept going back to]"],
            ["Best moment", "[One specific moment from this stay]"],
          ].map(([label, value]) => (
            <div key={label} className="border-b border-dashed border-border pb-3">
              <dt className="text-[11px] font-medium tracking-[0.16em] text-wag-sage uppercase">
                {label}
              </dt>
              <dd className="mt-1 font-display text-[1.35rem] text-serif-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-8 rounded-[20px] border border-wag-sage/30 bg-cream px-5 py-5">
          <p className="text-[11px] font-medium tracking-[0.16em] text-sage-ink uppercase">
            Camp report card
          </p>
          <h3 className="mt-1 font-display text-[1.6rem] font-semibold text-serif-ink">
            The fun kind
          </h3>
          <div className="mt-4 flex items-end justify-between gap-4 border-b border-border pb-3">
            <p className="font-display text-[1.25rem] text-serif-ink">
              [Best skill this stay]
            </p>
            <p className="font-display text-[2.4rem] leading-none font-semibold text-wag-sage">
              A
            </p>
          </div>
          <div className="mt-3 flex items-end justify-between gap-4">
            <p className="font-display text-[1.25rem] text-serif-ink">
              [The silly thing they perfected]
            </p>
            <p className="text-right font-script text-[1.8rem] leading-none text-rose">
              Honors
            </p>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-label-muted">
            Write one true A and one funny honors line for this dog only. An
            example of the honors voice is &quot;Honors in Sunny Couch Studies.&quot;
            Replace it with what this dog actually did.
          </p>
        </section>

        <section className="mt-8 rounded-[20px] bg-wag-sage px-5 py-6 text-cream">
          <p className="text-[11px] font-medium tracking-[0.16em] text-blush uppercase">
            {stayReportVariantLabels[variant]} closing
          </p>
          <p className="mt-3 text-[16px] leading-relaxed">{closing}</p>
          <div className="mt-5 flex flex-wrap gap-3 print:hidden">
            <a
              href={holidayCare.roverUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill bg-cream px-5 py-3 text-wag-sage"
            >
              Book [Dog]&apos;s next stay on Rover
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
