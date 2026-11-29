import type { Metadata } from "next";
import { StayReportScrapbook } from "@/components/stay-report/StayReportScrapbook";
import { servicePageMetadata } from "@/lib/metadata";
import { sitePhotos } from "@/data/sitePhotos";

export const metadata: Metadata = servicePageMetadata(
  "/stay-report",
  "Go-Home Scrapbook | Camp Waco Stay Report | Keep Waco Wagging",
  "A scrapbook-style go-home report for Camp Waco and Keep Waco Wagging boarding stays, with photo slots, a favorite friend, a favorite spot, a best moment, and a fun report card.",
  sitePhotos.boardingDogs,
);

export default function StayReportPage() {
  return (
    <section className="mx-auto max-w-[920px] px-6 py-12 sm:py-16">
      <p className="eyebrow tracking-[0.22em]">Stay report template</p>
      <h1 className="heading mt-2 text-[clamp(2.1rem,5vw,3.3rem)]">
        Send them home with a{" "}
        <span className="font-script font-normal text-rose">story</span>
      </h1>
      <p className="dek mt-4 max-w-2xl">
        Fill this in for the dog who just stayed. Pick the closing that matches
        the holiday, then replace every bracket. Presented by Platinum Scoops
        for Keep Waco Wagging and Camp Waco.
      </p>
      <div className="mt-8">
        <StayReportScrapbook />
      </div>
    </section>
  );
}
