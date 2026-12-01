import Link from "next/link";
import { WagWatchCard } from "@/components/wagwatch/WagWatchCard";
import { getPublishedWagWatch } from "@/data/wagWatch";

/** Homepage preview of the newest Wag Watch items. Empty-safe (drafts hidden). */
export function WagWatchPreview() {
  const items = getPublishedWagWatch().slice(0, 3);
  if (items.length === 0) return null;

  return (
    <section className="bg-soft-cream">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow tracking-[0.24em]">Wag Watch</p>
            <h2 className="heading mt-2 text-[clamp(1.9rem,3.6vw,2.6rem)]">
              What Waco dog parents need to know
            </h2>
            <p className="dek mt-2 max-w-lg text-[15px]">
              Timely, sourced updates for Waco and McLennan County dog parents.
            </p>
          </div>
          <Link
            href="/wag-watch"
            className="border-b border-[#d9b7b2] pb-0.5 text-xs font-medium tracking-[0.12em] text-rose-deep uppercase hover:border-wag-sage hover:text-wag-sage"
          >
            All of Wag Watch →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <WagWatchCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
