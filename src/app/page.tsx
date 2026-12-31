import type { Metadata } from "next";
import { DogMatchTeaser } from "@/components/dog-match/DogMatchTeaser";
import { ChoosePath } from "@/components/home/ChoosePath";
import { HomeApprovedNote } from "@/components/home/HomeApprovedNote";
import { HomeBrandStory } from "@/components/home/HomeBrandStory";
import { HomeCampWeek } from "@/components/home/HomeCampWeek";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeMerchStrip } from "@/components/home/HomeMerchStrip";
import { HomeServicesBand } from "@/components/home/HomeServicesBand";
import { HomeSoftProof } from "@/components/home/HomeSoftProof";
import { HomeWeekendPreview } from "@/components/home/HomeWeekendPreview";
import { WagClubSignup } from "@/components/home/WagClubSignup";
import { WagWatchPreview } from "@/components/home/WagWatchPreview";
import { designPhotos } from "@/data/designPhotos";
import { servicePageMetadata } from "@/lib/metadata";
import { publicPageMeta } from "@/lib/publicPageMeta";

export const revalidate = 600;

export const metadata: Metadata = servicePageMetadata(
  "/",
  publicPageMeta.home.title,
  publicPageMeta.home.description,
  designPhotos.homeHero,
);

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeCampWeek />
      <HomeServicesBand />
      <ChoosePath />
      <HomeSoftProof />
      <DogMatchTeaser />
      <WagWatchPreview />
      <HomeWeekendPreview />
      <HomeApprovedNote />
      <HomeBrandStory />
      <HomeMerchStrip />
      <div id="guides" className="scroll-mt-24">
        <WagClubSignup id="wag-club" sourcePage="/" variant="closer" />
      </div>
    </>
  );
}
