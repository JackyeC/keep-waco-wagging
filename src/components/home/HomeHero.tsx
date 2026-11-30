import Image from "next/image";
import Link from "next/link";
import { RoverTrustLink } from "@/components/RoverTrustLink";
import { designPhotos } from "@/data/designPhotos";
import { brandLanguage, ctas } from "@/lib/site";

export function HomeHero() {
  const hero = designPhotos.homeHero;

  return (
    <section className="relative min-h-[min(92vh,860px)] w-full overflow-hidden bg-bark">
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover motion-hero-image"
        style={{
          objectPosition:
            "objectPosition" in hero ? hero.objectPosition : "center center",
        }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-bark/92 via-bark/55 to-bark/25"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-bark/60 via-bark/20 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[min(92vh,860px)] max-w-[1200px] flex-col justify-end px-6 pb-12 pt-28 sm:pb-14 lg:pb-16">
        <div className="motion-hero-copy max-w-2xl text-cream">
          <p className="text-[11px] font-medium tracking-[0.2em] text-cream/75 uppercase">
            {brandLanguage.heroLine.replace(/\.$/, "")}
          </p>
          <h1 className="mt-3 max-w-xl font-display text-[clamp(2.05rem,4.6vw,3.45rem)] leading-[1.05] font-medium tracking-[-0.02em] text-cream drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
            Home-based dog boarding and small-group daycare in Waco
          </h1>
          <p className="mt-4 max-w-lg text-[15px] font-light leading-relaxed text-cream/90">
            Your dog spends the day with Jackye and Todd, with supervised play,
            time to rest, and photo updates so you can see how they&apos;re
            settling in.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={ctas.requestBoarding.href}
              className="btn-pill bg-cream px-7 py-3.5 text-bark hover:bg-soft-cream"
            >
              {ctas.requestBoarding.label}
            </Link>
            <Link
              href={ctas.askAboutDaycare.href}
              className="btn-pill border border-cream/80 bg-transparent px-7 py-3.5 text-cream hover:bg-cream/10"
            >
              {ctas.askAboutDaycare.label}
            </Link>
          </div>
          <p className="mt-4 text-[13px] text-cream/85">
            <RoverTrustLink className="text-cream/90" />
          </p>
          <Link
            href={ctas.exploreDirectory.href}
            className="mt-5 inline-block text-xs font-medium tracking-[0.16em] text-cream uppercase underline decoration-cream/50 underline-offset-4 transition-colors hover:decoration-cream"
          >
            Explore dog-friendly Waco
          </Link>
          <div className="mt-4">
            <a
              href={ctas.getScoopingQuote.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill border border-cream/70 bg-bark/30 px-6 py-3 text-[13px] text-cream hover:bg-cream/10"
            >
              {ctas.getScoopingQuote.label}
            </a>
          </div>
          <p className="mt-6 text-[11px] font-medium tracking-[0.18em] text-cream/65 uppercase">
            {brandLanguage.brandByLine}
          </p>
        </div>
      </div>
    </section>
  );
}
