import Link from "next/link";
import { PawPrint } from "lucide-react";
import { RoverTrustLink } from "@/components/RoverTrustLink";
import { cityConfig, ctas } from "@/lib/site";

/**
 * Daycare inquiry, with the Rover profile kept for boarding and reviews.
 * Expired referral discounts must not appear here.
 */
export function RoverReferralCta({
  variant = "panel",
}: {
  variant?: "panel" | "compact";
}) {
  if (variant === "compact") {
    return (
      <Link href={ctas.askAboutDaycare.href} className="btn-pill btn-sage px-7 py-3">
        {ctas.askAboutDaycare.label}
      </Link>
    );
  }

  return (
    <section className="mx-auto max-w-[1200px] px-6">
      <div className="overflow-hidden rounded-[24px] bg-wag-sage px-6 py-10 text-cream sm:px-10 sm:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-blush uppercase">
              <PawPrint className="h-4 w-4" aria-hidden="true" /> Daytime care
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.1] font-medium text-cream">
              Ask Jackye and Todd about daycare
            </h2>
            <p className="mt-3 max-w-xl text-[15.5px] font-light text-cream/90">
              Daycare and Camp Clayton are confirmed with us directly. Tell us
              the days you need. Boarding for new guests is requested on Rover.
            </p>
            <p className="mt-3 text-[13px] text-cream/90">
              <RoverTrustLink className="text-cream" />
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Link
              href={ctas.askAboutDaycare.href}
              className="btn-pill bg-cream px-8 py-4 text-wag-sage hover:bg-blush hover:text-bark"
            >
              {ctas.askAboutDaycare.label}
            </Link>
            <a
              href={cityConfig.rover.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-cream underline decoration-cream/50 underline-offset-4 hover:decoration-cream"
            >
              Rover profile for boarding and reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
