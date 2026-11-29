import { SummerCampCalendar } from "@/components/camp/SummerCampCalendar";
import { HolidaySchedule } from "@/components/holiday/HolidaySchedule";
import type { Metadata } from "next";
import { CampClaytonExplainer } from "@/components/camp/CampClaytonExplainer";
import { CampClaytonLifePhotos } from "@/components/camp/CampClaytonLifePhotos";
import { ServicePageView } from "@/components/service/ServicePageView";
import { getServicePage } from "@/data/servicePages";
import { servicePageMetadata } from "@/lib/metadata";

const config = getServicePage("summer-daycare");

/** Holiday labels are rendered on the server. Refresh them with the events calendar. */
export const revalidate = 600;

export const metadata: Metadata = servicePageMetadata(
  "/camp-waco",
  config.seo.title,
  config.seo.description,
  config.hero.image,
);

export default function CampWacoPage() {
  return (
    <ServicePageView config={config} beforeIncluded={<CampClaytonExplainer />}>
      <CampClaytonLifePhotos />
      <div className="mx-auto max-w-[1200px] px-6">
        <HolidaySchedule id="holidays" className="mt-14" />
        <SummerCampCalendar id="calendar" variant="full" className="mt-14" />
      </div>
    </ServicePageView>
  );
}
