import { cityConfig } from "@/lib/site";
import { getWacoTodayISO } from "@/data/summerDaycare";

/**
 * 2026 holiday boarding windows for Camp Waco / Camp Clayton.
 * Direct-client rates below are the rates Jackye supplied for this season.
 * Public Rover listing rates stay in src/data/rover.ts and are not rewritten here.
 */

export const holidayCare = {
  directNightly: "$40 a night",
  holidayNightAddOn: "+$10 a night",
  daycareRate: "$37 per dog per day",
  daycareHours: "Monday through Friday, 8 AM to 6 PM",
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
  /** Christmas spots are filling up. Do not apply this to other holidays. */
  fillingUp?: boolean;
  artwork?: { src: string; alt: string };
};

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
      "If you are traveling for Hanukkah, we would love to have your dog. Book the nights you need. Weekday daycare still runs Monday through Friday.",
    artwork: {
      src: "/pictures/holiday/hanukkah-still-life.jpg",
      alt: "Seasonal artwork of a lit menorah on linen. Not a client photo and not a dog.",
    },
  },
  {
    id: "christmas",
    name: "Christmas",
    dateLabel: "Thursday, December 24 through Saturday, December 26, 2026",
    startsOn: "2026-12-24",
    endsOn: "2026-12-26",
    summary:
      "Christmas spots are filling up. December 24 to 26 is the holiday boarding window, and holiday nights add $10 a night.",
    fillingUp: true,
    artwork: {
      src: "/pictures/holiday/christmas-still-life.jpg",
      alt: "Seasonal artwork of a wreath, sage ribbon, and warm lights. Not a client photo and not a dog.",
    },
  },
  {
    id: "new-years",
    name: "New Year's",
    dateLabel: "Thursday, December 31, 2026 through Friday, January 1, 2027",
    startsOn: "2026-12-31",
    endsOn: "2027-01-01",
    summary:
      "New Year's boarding runs December 31 to January 1. Holiday nights add $10 a night. We keep the house calm: no fireworks and no loud noisemakers.",
    artwork: {
      src: "/pictures/holiday/new-year-still-life.jpg",
      alt: "Seasonal artwork of ribbon and rosemary on a cream table. Not a client photo and not a dog.",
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
  if (status === "now") return "Happening now";
  if (window.fillingUp) return "Spots filling up";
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
    src: "/pictures/yappy-hours/IMG_3544.webp",
    alt: "Dogs and guests at a Yappy Hour at Brotherwell Brewing in Waco",
    caption: "A real Yappy Hour in Waco",
  },
] as const;

export type PhotoPlaceholder = {
  id: string;
  slot: string;
  page: string;
  need: string;
};

/**
 * Spots that need a real photo from Jackye's DOGS album.
 * These are not filled with stand-in dogs.
 */
export const photoPlaceholders: readonly PhotoPlaceholder[] = [
  {
    id: "hanukkah-stay",
    slot: "Hanukkah card",
    page: "Holiday calendar",
    need: "A real photo from a Hanukkah stay or camp day. Upload it from the DOGS album. Do not add a dog's name unless the file name already names them.",
  },
  {
    id: "christmas-stay",
    slot: "Christmas boarding card",
    page: "Holiday calendar",
    need: "A real photo from the December 24 to 26 boarding window. Upload it from the DOGS album. Do not add a dog's name unless the file name already names them.",
  },
  {
    id: "new-years-stay",
    slot: "New Year's card",
    page: "Holiday calendar",
    need: "A real photo from a New Year's stay. Upload it from the DOGS album. Do not add a dog's name unless the file name already names them.",
  },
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
    "Thanks for trusting us with [Dog]! Christmas spots are filling up fast, so if you're traveling for the holidays, book [Dog]'s stay with us on Rover soon. A review there would mean the world to our little Waco family business, too. 💜",
  hanukkah:
    "Thanks for trusting us with [Dog]! If you're traveling for Hanukkah (Dec 4–12), we'd love to have [Dog] back. Book with us on Rover anytime, and a review there means the world to our little Waco family business. 💜",
};

export const stayReportVariantLabels: Record<StayReportVariant, string> = {
  everyday: "This stay",
  thanksgiving: "Thanksgiving",
  christmas: "Christmas",
  hanukkah: "Hanukkah",
};
