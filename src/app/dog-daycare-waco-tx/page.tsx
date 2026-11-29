import type { Metadata } from "next";
import { CampClaytonMeet } from "@/components/camp/CampClaytonMeet";
import { SummerCampCalendar } from "@/components/camp/SummerCampCalendar";
import { HolidaySchedule } from "@/components/holiday/HolidaySchedule";
import { PetCareServiceLanding } from "@/components/pet-care/PetCareServiceLanding";
import { getPetCareLanding } from "@/data/petCareLandings";
import { servicePageMetadata } from "@/lib/metadata";

const config = getPetCareLanding("dog-daycare-waco-tx");

/** Holiday labels are rendered on the server. Refresh them with the events calendar. */
export const revalidate = 600;

export const metadata: Metadata = servicePageMetadata(
  config.path,
  config.seo.title,
  config.seo.description,
  config.hero.image,
);

export default function DogDaycareWacoTxPage() {
  return (
    <>
      <PetCareServiceLanding config={config} />
      <div className="mx-auto max-w-[1200px] space-y-10 px-6 pb-8">
        <CampClaytonMeet />
        <HolidaySchedule id="holidays" variant="compact" />
        <SummerCampCalendar id="camp-waco" variant="home" className="mt-6" />
      </div>
    </>
  );
}
