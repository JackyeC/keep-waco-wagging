import Link from "next/link";
import { CampClaytonBookingNote } from "@/components/camp/CampClaytonBookingNote";
import { daycareBringItems, daytimeCare } from "@/data/careVisit";
import { campClayton } from "@/data/summerDaycare";
import { ctas } from "@/lib/site";

export function CampClaytonExplainer() {
  return (
    <section className="mx-auto mt-14 max-w-[1200px] px-6">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow tracking-[0.22em]">A smaller, calmer group</p>
        <h2 className="heading mt-2 text-[clamp(1.85rem,3.5vw,2.4rem)]">
          Would your dog love Camp Clayton?
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-body-muted">
          Camp Clayton is for friendly, social dogs who enjoy being around other
          dogs but do better with a smaller, calmer group than a large
          commercial daycare. Dogs must be spayed or neutered and complete a
          successful meet-and-greet before their first day.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-body-muted">
          We adjust play, enrichment and rest to each dog. Not every dog has to
          enjoy every activity, and no dog is forced to participate.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-body-muted">
          {daytimeCare.handoff} {daytimeCare.dropOff}
        </p>
        <p className="mt-4 font-display text-[18px] font-semibold text-serif-ink">
          What to bring
        </p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {daycareBringItems.map((item) => (
            <li key={item} className="text-[14px] leading-relaxed text-body-muted">
              · {item}
            </li>
          ))}
        </ul>
        <CampClaytonBookingNote className="mt-6" />
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Link href={ctas.askAboutDaycare.href} className="btn-pill btn-sage inline-flex px-6 py-3">
            {ctas.askAboutDaycare.label}
          </Link>
          <a
            href={campClayton.roverProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-wag-sage underline decoration-border underline-offset-4 hover:text-rose-deep"
          >
            Rover profile for boarding and reviews
          </a>
        </div>
      </div>
    </section>
  );
}
