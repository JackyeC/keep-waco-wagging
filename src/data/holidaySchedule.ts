import { cityConfig } from "@/lib/site";
import { getWacoTodayISO } from "@/data/summerDaycare";

/**
 * 2026 holiday boarding windows for Camp Waco / Camp Clayton.
 * Direct-client rates below are the rates Jackye supplied for this season.
 * Public Rover listing rates stay in src/data/rover.ts and are not rewritten here.
 */

export const holidayCare = {
  publicNightly: "$50 per night, fees included",
  holidayPricingNote: "Holiday pricing is shown on Rover at booking.",
  daycareRate: "$35 per dog per day",
  daycareHours: "every day, 8 AM to 6 PM, including Christmas and New Year's",
  meetAndGreet: "A meet and greet is required before a first stay.",
  existingClients: "Existing clients book directly.",
  newCustomers: "New customers book through Rover.",
  roverUrl: cityConfig.rover.referralUrl,
  phoneDisplay: cityConfig.sponsor.phoneDisplay,
  phoneHref: cityConfig.sponsor.phoneHref,
  email: cityConfig.publicEmail,
} as const;

export type HolidayId = "thanksgiving" | "hanukkah" | "christmas" | "new-years";

export type HolidayStatus = "done" | "now" | "upcoming";

export type HolidayWindow = {
  id: HolidayId;
  name: string;
  dateLabel: string;
  startsOn: string;
  endsOn: string;
  summary: string;
  /** Christmas boarding is filling up. Do not apply this to other holidays. */
  booked?: boolean;
  artwork?: { src: string; alt: string };
};

/** Lead line for the holiday schedule. Christmas boarding is not offered as open. */
export const holidayScheduleLead =
  "Thanksgiving is wrapped, and Christmas boarding is filling up. Hanukkah and New Year's are the boarding windows still ahead. If you need care over Christmas, ask about camp days.";

export const holidayWindows: readonly HolidayWindow[] = [
  {
    id: "thanksgiving",
    name: "Thanksgiving",
    dateLabel: "Thursday, November 26, 2026",
    startsOn: "2026-11-26",
    endsOn: "2026-11-26",
    summary:
      "Thanksgiving boarding is done for this year. Thank you to every family who trusted us with their dog.",
  },
  {
    id: "hanukkah",
    name: "Hanukkah",
    dateLabel: "Sundown Friday, December 4 through nightfall Saturday, December 12, 2026",
    startsOn: "2026-12-04",
    endsOn: "2026-12-12",
    summary:
      "If you are traveling for Hanukkah, we would love to have your dog. Book the nights you need. Camp is open every day, 8 AM to 6 PM, including weekends.",
    artwork: {
      src: "/pictures/holiday/hanukkah-illustration.webp",
      alt: "Illustration of a painted dog resting beside nine Hanukkah candles, not a photograph of a client dog.",
    },
  },
  {
    id: "christmas",
    name: "Christmas",
    dateLabel: "Wednesday, December 23 through Sunday, December 27, 2026",
    startsOn: "2026-12-23",
    endsOn: "2026-12-27",
    summary:
      "Christmas boarding is filling up. Ask about camp days! 💜",
    booked: true,
    artwork: {
      src: "/pictures/holiday/christmas-illustration.webp",
      alt: "Illustration of a painted dog asleep beside a small Christmas tree, not a photograph of a client dog.",
    },
  },
  {
    id: "new-years",
    name: "New Year's",
    dateLabel: "Thursday, December 31, 2026 through Friday, January 1, 2027",
    startsOn: "2026-12-31",
    endsOn: "2027-01-01",
    summary:
      "New Year's boarding runs December 31 to January 1. Holiday pricing is shown on Rover at booking. We keep the house calm: no fireworks and no loud noisemakers.",
    artwork: {
      src: "/pictures/holiday/new-year-illustration.webp",
      alt: "Illustration of a painted dog asleep on a sage sofa with rosemary and a gold ribbon, not a photograph of a client dog.",
    },
  },
];

export function getHolidayStatus(
  window: HolidayWindow,
  now = new Date(),
): HolidayStatus {
  const today = getWacoTodayISO(now);
  if (window.endsOn < today) return "done";
  if (window.startsOn <= today && window.endsOn >= today) return "now";
  return "upcoming";
}

export function holidayStatusLabel(
  window: HolidayWindow,
  now = new Date(),
): string {
  const status = getHolidayStatus(window, now);
  if (status === "done") return "Wrapped";
  if (window.booked) return "Filling up";
  if (status === "now") return "Happening now";
  return "On the calendar";
}

/** Real photos already in the repo. Captions do not name a dog. */
export const holidayRealPhotos = [
  {
    src: "/pictures/library/img-9496.webp",
    alt: "Two dogs on a golden-hour walk through a Waco neighborhood",
    caption: "A real pack walk from the photo library",
  },
  {
    src: "/pictures/library/img-1007.webp",
    alt: "Four dogs on a leafy neighborhood walk in Waco",
    caption: "A real pack walk from the photo library",
  },
  {
    src: "/pictures/camp-clayton/life-yard-play-smile.webp",
    alt: "A small dog smiling in the yard at Camp Clayton",
    caption: "A real Camp Clayton yard photo",
  },
  {
    src: "/pictures/camp-clayton/life-group-rest.webp",
    alt: "Dogs resting together on the tile and turf during a quiet break at Camp Clayton",
    caption: "A real Camp Clayton rest photo",
  },
] as const;

export type PhotoPlaceholder = {
  id: string;
  slot: string;
  page: string;
  need: string;
};

/**
 * Per-stay scrapbook slots. Fill each one from the DOGS album for that dog.
 * Holiday calendar art is illustration and is not listed here.
 */
export const photoPlaceholders: readonly PhotoPlaceholder[] = [
  {
    id: "scrapbook-moment",
    slot: "Best moment",
    page: "Go-home scrapbook",
    need: "A photo from this dog's stay. Upload it from the DOGS album before sending the report.",
  },
  {
    id: "scrapbook-spot",
    slot: "Favorite spot",
    page: "Go-home scrapbook",
    need: "A photo of this dog's favorite spot from the stay. Upload it from the DOGS album.",
  },
  {
    id: "scrapbook-friend",
    slot: "Favorite friend",
    page: "Go-home scrapbook",
    need: "A photo with this dog's favorite friend, only with permission to show the other dog. Upload it from the DOGS album.",
  },
];

export type StayReportVariant = "everyday" | "thanksgiving" | "christmas" | "hanukkah";

/** Holiday closings are the owner's copy. Brackets stay until a real dog is filled in. */
export const stayReportClosings: Record<StayReportVariant, string> = {
  everyday:
    "Thanks for trusting us with [Dog]! Want [him/her] back? Book [Dog]'s next stay with us on Rover anytime. And if you have a minute, a review there means the world to a small Waco family business. 💜",
  thanksgiving:
    "Thanks for trusting us with [Dog] over Thanksgiving! Want [him/her] back? Book [Dog]'s next stay with us on Rover anytime. And if you have a minute, a review there means the world to a small Waco family business. 💜",
  christmas:
    "Thanks for trusting us with [Dog]! Christmas boarding is filling up. Ask about camp days at keepwacowagging.com/camp-waco. A review on Rover would mean the world to our little Waco family business, too. 💜",
  hanukkah:
    "Thanks for trusting us with [Dog]! If you're traveling for Hanukkah (Dec 4–12), we'd love to have [Dog] back. Book with us on Rover anytime, and a review there means the world to our little Waco family business. 💜",
};

export const stayReportVariantLabels: Record<StayReportVariant, string> = {
  everyday: "This stay",
  thanksgiving: "Thanksgiving",
  christmas: "Christmas",
  hanukkah: "Hanukkah",
};
