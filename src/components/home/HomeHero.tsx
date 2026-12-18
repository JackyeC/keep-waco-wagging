import Image from "next/image";
import Link from "next/link";
import { designPhotos } from "@/data/designPhotos";
import { brandLanguage, ctas } from "@/lib/site";

export function HomeHero() {
  const hero = designPhotos.homeHero;

  return (
    <section className="relative min-h-[min(92vh,820px)] w-full overflow-hidden bg-bark">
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
        className="absolute inset-0 bg-gradient-to-t from-bark/90 via-bark/45 to-bark/20"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-bark/55 via-bark/15 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[min(92vh,820px)] max-w-[1200px] flex-col justify-end px-6 pb-14 pt-28 sm:pb-16 lg:pb-20">
        <div className="motion-hero-copy max-w-xl text-cream">
          <p className="text-[11px] font-medium tracking-[0.2em] text-cream/70 uppercase">
            For Waco dog parents
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.75rem,7vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.02em] text-cream drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
            {brandLanguage.heroLine.replace(/\.$/, "")}
          </h1>
          <p className="mt-4 max-w-md text-[15px] font-light leading-relaxed text-cream/90">
            Camp Clayton themed dog daycare in Waco, plus boarding, training,
            and poop scooping from Jackye and Todd, and an honest guide for
            when they&apos;d rather stay home.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={ctas.bookService.href}
              className="btn-pill bg-cream px-8 py-3.5 text-bark hover:bg-soft-cream"
            >
              Book dog care
            </Link>
            <Link
              href="/camp-waco"
              className="btn-pill border border-cream/80 px-8 py-3.5 text-cream hover:bg-cream hover:text-bark"
            >
              Camp Clayton
            </Link>
            <Link
              href={ctas.exploreDirectory.href}
              className="text-xs font-medium tracking-[0.16em] text-cream uppercase underline decoration-cream/50 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
            >
              Find a place for your dog
            </Link>
          </div>
          <p className="mt-6 text-[11px] font-medium tracking-[0.18em] text-cream/65 uppercase">
            {brandLanguage.brandByLine}
          </p>
        </div>
      </div>
    </section>
  );
}
