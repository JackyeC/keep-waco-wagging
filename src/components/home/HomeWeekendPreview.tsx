import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  weekendEdition,
  weekendParkPick,
  weekendSaturdayStops,
} from "@/data/weekend";

const homePicks = [
  {
    id: weekendSaturdayStops[0].id,
    title: weekendSaturdayStops[0].title,
    when: weekendSaturdayStops[0].when,
    address: weekendSaturdayStops[0].address,
    copy: weekendSaturdayStops[0].dogNote,
    href: weekendSaturdayStops[0].directoryHref,
  },
  {
    id: weekendSaturdayStops[1].id,
    title: weekendSaturdayStops[1].title,
    when: weekendSaturdayStops[1].when,
    address: weekendSaturdayStops[1].address,
    copy: weekendSaturdayStops[1].dogNote,
    href: weekendSaturdayStops[1].directoryHref,
  },
  {
    id: "park",
    title: weekendParkPick.title,
    when: weekendParkPick.when,
    address: weekendParkPick.address,
    copy: weekendParkPick.copy,
    href: weekendParkPick.directoryHref,
  },
] as const;

export function HomeWeekendPreview() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow tracking-[0.24em]">{weekendEdition.eyebrow}</p>
          <h2 className="heading mt-2 text-[clamp(1.9rem,3.6vw,2.6rem)]">
            {weekendEdition.title}
          </h2>
          <p className="dek mt-2 max-w-lg text-[15px]">
            Dog-friendly places to get out with your dog this weekend.
          </p>
        </div>
        <Link
          href="/weekend"
          className="border-b border-sage-700 pb-0.5 text-xs font-medium tracking-[0.12em] text-sage-700 uppercase hover:border-wag-sage hover:text-wag-sage"
        >
          Full weekend guide →
        </Link>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {homePicks.map((pick) => (
          <Link
            key={pick.id}
            href={pick.href}
            className="flex h-full flex-col rounded-[20px] border border-border bg-soft-cream p-6 transition-colors hover:border-rose"
          >
            <p className="text-[11px] font-medium tracking-[0.14em] text-wag-sage uppercase">
              {pick.when}
            </p>
            <h3 className="mt-2 font-display text-[1.35rem] font-medium text-serif-ink">
              {pick.title}
            </h3>
            <p className="mt-2 flex items-start gap-2 text-[13px] text-label-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {pick.address}
            </p>
            <p className="mt-4 flex-1 text-[14.5px] leading-relaxed text-body-muted">
              {pick.copy}
            </p>
            <p className="mt-5 text-xs font-medium tracking-[0.12em] text-sage-700 uppercase">
              See the listing →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
