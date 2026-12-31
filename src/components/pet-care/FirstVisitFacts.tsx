import {
  boardingArrival,
  boardingBringItems,
  daycareBringItems,
  daytimeCare,
} from "@/data/careVisit";

const facts = [
  {
    title: "Hours",
    body: `${daytimeCare.sameService} Open ${daytimeCare.hours}. The day rate is ${daytimeCare.rate}.`,
  },
  {
    title: "Drop-off and pickup",
    body: daytimeCare.dropOff,
  },
  {
    title: "First visit",
    body: daytimeCare.handoff,
  },
] as const;

/** Scannable answers that sit with the rates, before the booking button. */
export function FirstVisitFacts({
  kind,
}: {
  kind: "boarding" | "daycare";
}) {
  const bring = kind === "boarding" ? boardingBringItems : daycareBringItems;

  return (
    <div
      id="before-you-arrive"
      className="scroll-mt-28 rounded-[20px] border border-border bg-soft-cream p-6 md:p-7"
    >
      <p className="eyebrow tracking-[0.18em]">Before you come</p>
      <h3 className="heading mt-2 text-[clamp(1.45rem,2.4vw,1.85rem)]">
        Hours, handoff, and what to bring
      </h3>
      <dl className="mt-5 grid gap-4 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.title}>
            <dt className="font-display text-[18px] font-semibold text-serif-ink">
              {fact.title}
            </dt>
            <dd className="body-light mt-1.5 text-[14px]">{fact.body}</dd>
          </div>
        ))}
      </dl>
      {kind === "boarding" ? (
        <p className="body-light mt-4 text-[14px]">{boardingArrival}</p>
      ) : null}
      <div className="mt-5">
        <p className="font-display text-[18px] font-semibold text-serif-ink">
          What to bring
        </p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {bring.map((item) => (
            <li key={item} className="body-light text-[14px]">
              · {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
