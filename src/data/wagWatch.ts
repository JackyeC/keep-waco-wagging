/**
 * Wag Watch — structured, timely content for Waco dog parents.
 *
 * "What Waco dog parents need to know right now." This is NOT a generic blog;
 * it surfaces useful, timely info that may change what a dog parent does.
 *
 * TRUST RULES:
 * - Do not invent news. Every published item must be backed by real sources.
 * - Items marked `draft: true` are UNPUBLISHED and must never appear on public
 *   pages (filtered out by getPublishedWagWatch / getPublishedWagWatchBySlug).
 * - Show dates; keep sources; make old info easy to identify (expiresAt).
 *
 * The sample items below are intentionally left as drafts (unpublished)
 * placeholders so the system is fully built without publishing invented news.
 */

export type WagWatchCategory =
  | "Waco"
  | "McLennan County"
  | "Texas"
  | "Federal"
  | "Health & Safety"
  | "Recall"
  | "Travel"
  | "Animal Welfare"
  | "Money Saver"
  | "New & Noteworthy";

export type WagWatchUrgency =
  | "FYI"
  | "Good to Know"
  | "Act Soon"
  | "Important Alert";

export type WagWatchItem = {
  id: string;
  slug: string;
  headline: string;
  shortSummary: string;
  /** Structured article sections — only rendered when present. */
  whatHappened?: string;
  whyCare?: string;
  whatToDo?: string;
  wacoAngle?: string;
  category: WagWatchCategory;
  geographicScope?: string;
  publishedDate: string;
  updatedDate?: string;
  sourceUrls?: string[];
  sourceNames?: string[];
  actionLabel?: string;
  actionUrl?: string;
  urgency: WagWatchUrgency;
  featured?: boolean;
  /** ISO date after which the item is considered stale and hidden from public. */
  expiresAt?: string;
  /** One line tying this update to Camp Clayton; falls back to the default. */
  campCtaNote?: string;
  relatedDirectorySlug?: string;
  relatedEventSlug?: string;
  image?: { src: string; alt: string };
  /** When true, the item is UNPUBLISHED and never shown on public pages. */
  draft: boolean;
};

export const wagWatchCategories: WagWatchCategory[] = [
  "Waco",
  "McLennan County",
  "Texas",
  "Federal",
  "Health & Safety",
  "Recall",
  "Travel",
  "Animal Welfare",
  "Money Saver",
  "New & Noteworthy",
];

export const urgencyConfig: Record<
  WagWatchUrgency,
  { label: string; tone: "sage" | "sky" | "gold" | "alert" }
> = {
  FYI: { label: "FYI", tone: "sky" },
  "Good to Know": { label: "Good to Know", tone: "sage" },
  "Act Soon": { label: "Act Soon", tone: "gold" },
  "Important Alert": { label: "Important Alert", tone: "alert" },
};

/**
 * Published Wag Watch items. Every published item is backed by real, cited
 * sources — no invented news. Set draft: true to unpublish.
 */
export const wagWatchItems: WagWatchItem[] = [
  {
    id: "pet-circle-first-friday-dec-4-2026",
    slug: "pet-circle-free-adoptions-december-4",
    headline: "Pet Circle waives adoption fees on Friday, December 4",
    shortSummary:
      "First Friday free adoptions run noon to 6 PM at Pet Circle, 2032 Circle Road. The shelter says you pay $0.",
    whatHappened:
      "Pet Circle Regional Animal Center lists First Friday FREE Adoptions for Friday, December 4, 2026, from 12:00 PM to 6:00 PM at 2032 Circle Road, Waco. The listing says adoption fees are waived and you pay $0.",
    whyCare:
      "December 4 is a posted day to meet dogs and cats at Waco's shelter with the adoption fee listed at $0.",
    whatToDo:
      "Go during those hours. This is a shelter visit, so leave your own dog at home unless staff ask you to bring them for a meet. Check the event page that morning in case the listing changes.",
    wacoAngle:
      "Pet Circle is the City of Waco animal shelter, at 2032 Circle Road.",
    category: "Animal Welfare",
    geographicScope: "Waco",
    publishedDate: "2026-11-29",
    urgency: "Act Soon",
    expiresAt: "2026-12-05",
    sourceUrls: ["https://www.petcirclewaco.org/Events/First-Friday"],
    sourceNames: ["Pet Circle: First Friday free adoptions, December 4, 2026"],
    actionLabel: "See dog-friendly Waco events",
    actionUrl: "/events",
    draft: false,
  },
  {
    id: "pet-circle-weekend-adoptions-dec-2026",
    slug: "pet-circle-weekend-adoptions-12-dollars",
    headline: "Weekend adoptions at Pet Circle are $12 through December 27",
    shortSummary:
      "Pet Circle lists half-price weekend adoptions through Sunday, December 27, 2026. The page says all adoptions are $12. Saturdays run 10 AM to 5 PM and Sundays run 1 PM to 5 PM.",
    whatHappened:
      "The Pet Circle event Half Price Adoptions Every Weekend lists upcoming dates through Sunday, December 27, 2026, including Sunday, November 29. Saturdays are 10:00 AM to 5:00 PM and Sundays are 1:00 PM to 5:00 PM at 2032 Circle Road. The event snapshot says All Adoptions $12.",
    whyCare:
      "The posted weekend fee is $12, which is the shelter's own half-price listing for the rest of the year.",
    whatToDo:
      "Pick a Saturday or Sunday still on the list and meet animals at the shelter. Leave your own dog at home unless staff ask you to bring them. Confirm the date on the event page before you drive over.",
    wacoAngle: "The visits are at Pet Circle Regional Animal Center, 2032 Circle Road, Waco.",
    category: "Animal Welfare",
    geographicScope: "Waco",
    publishedDate: "2026-11-29",
    urgency: "Act Soon",
    expiresAt: "2026-12-28",
    sourceUrls: ["https://www.petcirclewaco.org/Events/Weekends"],
    sourceNames: ["Pet Circle: Half price adoptions every weekend, through December 27, 2026"],
    actionLabel: "See dog-friendly Waco events",
    actionUrl: "/events",
    draft: false,
  },
  {
    id: "waco-wonderland-dogs-dec-2026",
    slug: "waco-wonderland-leashed-dogs-december-4",
    headline: "Leashed dogs are welcome at Waco Wonderland, December 4 to 6",
    shortSummary:
      "Waco Wonderland is at Heritage Square December 4 to 6. Admission is free. Organizers welcome well-behaved, leashed dogs, and they do not recommend Friday evening because of the fireworks show.",
    whatHappened:
      "Waco Wonderland returns to Heritage Square December 4 to 6, 2026, for its 14th year. The site says admission is free and ride wristbands are sold separately. The info page says well-behaved, leashed dogs are welcome, and it does not recommend bringing dogs on Friday evening because of the fireworks show. Fireworks details for 2026 were still listed as coming soon.",
    whyCare:
      "It is one of downtown Waco's big holiday weekends, and the organizers published a dog policy instead of leaving it to guesswork.",
    whatToDo:
      "If your dog startles at booms, pick Saturday or Sunday. Bring a leash, water, and a plan to leave if the crowd is too much. Read the info page before you go, since the fireworks details were not final.",
    wacoAngle: "Heritage Square is at 300 Austin Avenue in downtown Waco.",
    category: "Waco",
    geographicScope: "Downtown Waco, Heritage Square",
    publishedDate: "2026-11-29",
    urgency: "Good to Know",
    expiresAt: "2026-12-07",
    sourceUrls: [
      "https://www.wacowonderland.com/",
      "https://www.wacowonderland.com/contact",
    ],
    sourceNames: [
      "Waco Wonderland: December 4 to 6, 2026",
      "Waco Wonderland info page: pet policy and fireworks note",
    ],
    actionLabel: "See dog-friendly Waco events",
    actionUrl: "/events",
    draft: false,
  },
  {
    id: "dash-for-daisies-dec-13-2026",
    slug: "dash-for-daisies-december-13",
    headline: "Dash for Daisies dachshund derby is Sunday, December 13",
    shortSummary:
      "The Will lists the derby for Sunday, December 13, 2026, from 12 PM to 8 PM at 5984 N. State Highway 6. Registration on the event page is 3:30 to 4:30 PM.",
    whatHappened:
      "The Will of Waco lists Dash for Daisies Dachshund Derby for Sunday, December 13, 2026, from 12:00 PM to 8:00 PM at 5984 N. State Highway 6, Waco. The event page lists registration from 3:30 to 4:30 PM.",
    whyCare:
      "It is a dog-specific afternoon in Waco, billed as a dachshund derby.",
    whatToDo:
      "Read the event page before you enter a dog. It is the place that lists who can race and any entry details that were not in the short listing.",
    wacoAngle: "The Will is at 5984 N. State Highway 6 in Waco.",
    category: "Waco",
    geographicScope: "Waco",
    publishedDate: "2026-11-29",
    urgency: "Good to Know",
    expiresAt: "2026-12-14",
    sourceUrls: [
      "https://www.thewillofwaco.com/event-details-registration/dash-for-daisies-dachshund-derby-weenie-dog-races-2026-12-13-12-00",
    ],
    sourceNames: ["The Will: Dash for Daisies, December 13, 2026"],
    actionLabel: "See dog-friendly Waco events",
    actionUrl: "/events",
    draft: false,
  },
  {
    id: "pet-circle-farmers-market-dec-12-2026",
    slug: "pet-circle-downtown-farmers-market-december-12",
    headline: "Pet Circle will be at the Downtown Farmers Market on December 12",
    shortSummary:
      "Saturday, December 12, 2026, 9 AM to 1 PM at 200 E. Bridge Street. Pet Circle says the stop is to share program information.",
    whatHappened:
      "Pet Circle lists a Downtown Waco Farmer's Market stop for Saturday, December 12, 2026, from 9:00 AM to 1:00 PM at 200 E. Bridge Street. The shelter says it will share information about its programs and how to support the shelter.",
    whyCare:
      "The market is a leashed-dog outing, and this booth is a chance to talk with the shelter. The listing describes an information booth, so do not assume adoptable animals will be on site.",
    whatToDo:
      "Bring a leash and bags if your dog comes to the market. Treat the Pet Circle table as an outreach booth.",
    wacoAngle: "The Downtown Farmers Market meets at 200 E. Bridge Street.",
    category: "Waco",
    geographicScope: "East Waco, Bridge Street",
    publishedDate: "2026-11-29",
    urgency: "FYI",
    expiresAt: "2026-12-13",
    sourceUrls: ["https://www.petcirclewaco.org/Events/Farmers-Market"],
    sourceNames: ["Pet Circle: Downtown Farmers Market, December 12, 2026"],
    actionLabel: "See dog-friendly Waco events",
    actionUrl: "/events",
    draft: false,
  },
  {
    id: "pet-circle-clinic-ribbon-dec-18-2026",
    slug: "pet-circle-veterinary-clinic-ribbon-cutting",
    headline: "Pet Circle cuts the ribbon on its veterinary clinic Friday, December 18",
    shortSummary:
      "Friday, December 18, 2026, at 10 AM at 2032 Circle Road. Pet Circle is celebrating its new Veterinary Clinic and Surgery Center.",
    whatHappened:
      "Pet Circle lists a Veterinary and Surgery Center ribbon cutting for Friday, December 18, 2026, at 10:00 AM at Pet Circle Regional Animal Center, 2032 Circle Road. The listing says the shelter is celebrating its newly constructed Veterinary Clinic and Surgery Center.",
    whyCare:
      "It is shelter news for Waco dog parents who use Pet Circle for adoptions, reclaim, and care.",
    whatToDo:
      "The public listing is the ribbon cutting itself. Check that event page if you want to attend.",
    wacoAngle: "The celebration is at the city shelter campus on Circle Road.",
    category: "Waco",
    geographicScope: "Waco",
    publishedDate: "2026-11-29",
    urgency: "FYI",
    expiresAt: "2026-12-19",
    sourceUrls: ["https://www.petcirclewaco.org/Events/Ribbon-Cutting"],
    sourceNames: ["Pet Circle: Veterinary and Surgery Center ribbon cutting, December 18, 2026"],
    draft: false,
  },
  {
    id: "petvet-waco-clinic-dec-19-2026",
    slug: "petvet-waco-vaccine-clinic-december-19",
    headline: "PetVet lists a Waco vaccine clinic for Saturday, December 19",
    shortSummary:
      "PetVet at Tractor Supply, 300 N. Valley Mills Road, lists Saturday, December 19, 2026, from 9:30 AM to 11:00 AM. Prices are on the clinic page.",
    whatHappened:
      "The PetVet Waco clinic page lists an upcoming vaccination clinic for Saturday, December 19, 2026, from 9:30 AM to 11:00 AM at Tractor Supply, 300 N. Valley Mills Road, Waco.",
    whyCare:
      "It is a posted vaccine clinic in Waco before the Christmas travel week. The page publishes its own prices, so this note does not repeat them.",
    whatToDo:
      "Read the clinic page for what is offered and what it costs before you go.",
    wacoAngle: "The clinic is inside the Tractor Supply at 300 N. Valley Mills Road.",
    category: "Health & Safety",
    geographicScope: "Waco",
    publishedDate: "2026-11-29",
    urgency: "Good to Know",
    expiresAt: "2026-12-20",
    sourceUrls: [
      "https://locations.petvet.vippetcare.com/tx/waco/300-n.-valley-mills-rd./1462/",
    ],
    sourceNames: ["PetVet: Waco vaccination clinic, December 19, 2026"],
    draft: false,
  },
  {
    id: "waco-microchip-required-2026",
    slug: "waco-pets-need-a-microchip",
    headline: "Waco requires a microchip for pets",
    shortSummary:
      "Pet Circle states that microchips are required for pets in the City of Waco. A found animal can be scanned at a Waco fire station.",
    whatHappened:
      "On November 29, 2026, the Pet Circle microchip page said microchips are required for pets in the City of Waco. It also says a found animal can be scanned at any Waco fire station. Chapter 5 of the Waco code of ordinances is the city's animal code, including its vaccination and microchip sections.",
    whyCare:
      "A chip is how the shelter and the fire stations match a loose dog back to a person. This note does not add a license fee, because the pages checked did not state one.",
    whatToDo:
      "If your dog is not chipped, ask your veterinarian or watch Pet Circle's events page for a clinic. If you find a stray, take it to a Waco fire station for a scan and follow the instructions there. Keep the chip registration in your name.",
    wacoAngle:
      "Animal Services and Pet Circle share the campus at 2032 Circle Road. Animal Control can be reached at (254) 750-1765.",
    category: "Waco",
    geographicScope: "City of Waco",
    publishedDate: "2026-11-29",
    urgency: "Good to Know",
    expiresAt: "2027-03-31",
    sourceUrls: [
      "https://www.petcirclewaco.org/Programs/Microchip",
      "https://library.municode.com/tx/waco/codes/code_of_ordinances?nodeId=PTIICOOR_CH5AN",
      "https://www.waco-texas.com/Departments/Animal-Services/Animal-Control",
    ],
    sourceNames: [
      "Pet Circle: microchips are required for pets in the City of Waco",
      "City of Waco code of ordinances, Chapter 5, Animals",
      "City of Waco Animal Control",
    ],
    draft: false,
  },
  {
    id: "december-holiday-pet-hazards-2026",
    slug: "december-holiday-hazards-for-dogs",
    headline: "Holiday chocolate, tinsel, and plants are the December risks for dogs",
    shortSummary:
      "The AVMA winter holiday guide flags chocolate, xylitol, bones, tinsel and ribbons, and common holiday plants. Keep them out of reach through New Year's.",
    whatHappened:
      "The American Veterinary Medical Association winter holiday pet safety page lists chocolate as toxic to dogs and cats, warns that some baked goods contain the sweetener xylitol, and says bones can cause choking or intestinal blockage. It also says tinsel, ribbons, and wreaths can cause choking or blockage if a pet eats them, and it names poinsettia, amaryllis, mistletoe, balsam, pine, cedar, and holly as plants that can be dangerous if eaten.",
    whyCare:
      "December houses fill up with exactly those things, and a curious dog does not know the tree is decor.",
    whatToDo:
      "Keep chocolate, sweets, bones, ribbons, tinsel, and those plants where a dog cannot reach them. If your dog eats one, call your veterinarian or an emergency clinic right away.",
    wacoAngle:
      "The advice is national, and it applies in a Waco living room the same way. Camp Waco's Christmas boarding window is December 24 to 26 if you would rather the dog skip the party.",
    category: "Health & Safety",
    geographicScope: "Waco & McLennan County",
    publishedDate: "2026-11-29",
    urgency: "Good to Know",
    expiresAt: "2027-01-02",
    sourceUrls: ["https://www.avma.org/resources-tools/pet-owners/petcare/holiday-pet-safety"],
    sourceNames: ["American Veterinary Medical Association: winter holiday pet safety"],
    actionLabel: "See holiday boarding",
    actionUrl: "/dog-boarding-waco-tx",
    draft: false,
  },
  {
    id: "cold-weather-dog-safety-2026",
    slug: "cold-weather-safety-for-waco-dogs",
    headline: "When a cold snap hits, shorten the walk and wipe the paws",
    shortSummary:
      "AVMA cold-weather guidance: dogs can get hypothermia and frostbite, de-icers and antifreeze are poisonous, and a cold car is not a safe place to wait.",
    whatHappened:
      "The American Veterinary Medical Association cold weather page says a dog's tolerance depends on coat, body fat, age, and health. Short-haired and short-legged dogs chill faster. Dogs can get frostbite and hypothermia. Antifreeze is deadly in small amounts, and de-icers can make a dog sick if licked off the paws. A car cools quickly and is unsafe for a dog left inside.",
    whyCare:
      "Waco winters are mild until they are not. A sudden freeze is when pavement salt, puddled antifreeze, and a parked car become the problem.",
    whatToDo:
      "Shorten the walk when it is actually cold. Wipe paws, legs, and belly after you come inside. Never leave a dog in a cold car. Call a veterinarian if your dog is shivering, anxious, weak, or stops moving. This note is not a forecast.",
    wacoAngle:
      "There was no city cold-weather advisory attached to this update. Use the AVMA steps when the temperature actually drops.",
    category: "Health & Safety",
    geographicScope: "Waco & McLennan County",
    publishedDate: "2026-11-29",
    urgency: "Good to Know",
    expiresAt: "2027-03-01",
    sourceUrls: [
      "https://www.avma.org/resources-tools/pet-owners/petcare/cold-weather-animal-safety",
    ],
    sourceNames: ["American Veterinary Medical Association: cold weather animal safety"],
    draft: false,
  },
  {
    id: "waco-dog-heat-safety",
    slug: "waco-dog-heat-safety",
    headline: "Central Texas heat: keeping your Waco dog safe on hot days",
    shortSummary:
      "Waco summers stay dangerously hot well into fall. Hot pavement and parked cars are the biggest risks — here's the quick, vet-backed playbook.",
    whatHappened:
      "Central Texas routinely sees high heat from late spring into October. Veterinary and animal-welfare groups warn that warm-weather outings can turn dangerous fast for dogs, even on days that don't feel extreme to people. Two risks stand out: hot pavement, and dogs left in parked cars.",
    whyCare:
      "Dogs cool themselves mainly by panting and overheat far faster than people. Pavement can run 40–60°F hotter than the air — on an 85°F day, asphalt can hit ~135°F and burn paw pads in under a minute. A parked car can reach deadly temperatures within minutes, even with the windows cracked. Heatstroke is a true emergency and is often fatal without fast care.",
    whatToDo:
      "Do the 7-second test: press the back of your hand on the pavement for 7 seconds — if you can't hold it, it's too hot for paws. Walk in the early morning or after dark, stick to grass and shade, and bring water. Never leave your dog in a parked car, even briefly. Learn the signs of heat stress — heavy panting, drooling, weakness, unsteadiness, bright or dark gums, vomiting, or collapse. If you see them, move your dog to shade or AC, wet them with cool (not ice-cold) water, and get to a vet immediately — don't wait.",
    wacoAngle:
      "For after-hours emergencies, Waco Animal Emergency Clinic (3901 Jack Kultgen Fwy.) offers overnight and weekend care — save the number before you need it: (254) 752-6100. When you do head out, choose shaded, grassy spots over hot concrete.",
    category: "Health & Safety",
    geographicScope: "Waco & McLennan County",
    publishedDate: "2026-08-18",
    updatedDate: "2026-08-18",
    urgency: "Important Alert",
    expiresAt: "2026-10-20",
    sourceUrls: [
      "https://www.avma.org/resources-tools/pet-owners/petcare/warm-weather-pet-safety",
      "https://www.aspca.org/pet-care/general-pet-care/hot-weather-safety-tips",
      "https://www.aaha.org/resources/how-to-protect-dog-paws-from-hot-pavement/",
      "https://vetmed.tamu.edu/news/pet-talk/protecting-pets-from-heat-stress/",
    ],
    sourceNames: [
      "American Veterinary Medical Association — Warm weather pet safety",
      "ASPCA — Hot weather safety tips",
      "AAHA — How to protect dog paws from hot pavement",
      "Texas A&M School of Veterinary Medicine — Protecting pets from heat stress",
    ],
    actionLabel: "Find dog-friendly places with shade",
    actionUrl: "/dog-friendly-waco",
    relatedDirectorySlug: "cameron-park",
    image: {
      src: "/pictures/pool-pack.webp",
      alt: "Dogs cooling off in water during a hot Central Texas day",
    },
    draft: false,
  },
  {
    id: "bridge-street-fall-concerts-2026",
    slug: "waco-fall-concerts-bridge-street-plaza",
    headline:
      "Free fall concerts return to Waco's dog-friendly Bridge Street Plaza",
    shortSummary:
      "The free Levitt AMP Waco Music Series is back at Bridge Street Plaza this fall (Sept 10–Oct 8, 2026) — an easy, walkable outing at a leashed-dog-welcome public space.",
    whatHappened:
      "Creative Waco's free Levitt AMP Waco Music Series returns to Bridge Street Plaza for its fall run, Sept. 10 through Oct. 8, 2026. Bridge Street Plaza is Waco's public 'Front Porch' in East Waco — an open, walkable gathering space where leashed dogs are welcome (the Waco Downtown Farmers Market that meets there even keeps a doggie clean-up station on site).",
    whyCare:
      "It's a free, local, outdoor thing to do — and the plaza is one of the more dog-welcoming public spaces downtown. Cooler fall evenings also make it more comfortable for dogs than a summer afternoon.",
    whatToDo:
      "Bring a lawn chair and water. Keep your dog leashed, and pick up after them. Note: the concert series doesn't publish a specific pet policy, so use your judgment — a crowded evening concert isn't the right fit for every dog. Reactive, shy, or noise-sensitive dogs may be happier at home, especially near the stage.",
    wacoAngle:
      "Bridge Street Plaza sits at 200 E. Bridge St., linking downtown to the historic Elm Avenue corridor — an easy add-on to a dog-friendly East Waco afternoon.",
    category: "New & Noteworthy",
    geographicScope: "Waco (East Waco / Bridge Street Plaza)",
    publishedDate: "2026-08-18",
    urgency: "Good to Know",
    expiresAt: "2026-10-09",
    sourceUrls: [
      "https://levitt.org/amp-waco-tx/",
      "https://creativewaco.org/events/levitt",
      "https://www.waco-texas.com/Departments/Parks-Recreation/Parks-Playgrounds-Splash-Pads-Trails/Bridge-Street",
    ],
    sourceNames: [
      "Levitt Foundation — Levitt AMP Waco (series dates)",
      "Creative Waco — Levitt AMP Waco Music Series 2026",
      "City of Waco — Bridge Street Plaza",
    ],
    actionLabel: "See dog-friendly places in Waco",
    actionUrl: "/dog-friendly-waco",
    relatedDirectorySlug: "bridge-street-plaza",
    image: {
      src: "/pictures/community-walk.webp",
      alt: "People walking dogs on leash at an outdoor Waco gathering space",
    },
    draft: false,
  },
  {
    id: "thanksgiving-dog-food-safety-2026",
    slug: "thanksgiving-table-food-and-your-dog",
    headline: "Thanksgiving plates and your dog: what stays on the table",
    shortSummary:
      "Turkey bones, onions, grapes, raisins, and dessert are the usual Thanksgiving trouble for dogs. Here is the short list and who to call in Waco if something goes wrong.",
    whatHappened:
      "Thanksgiving is Thursday, November 26. The American Veterinary Medical Association publishes a holiday safety guide every year because rich food, bones, and busy houses add up to avoidable vet visits.",
    whyCare:
      "Fatty foods are hard for dogs to digest. Poultry bones can damage the digestive tract. Onions, raisins, and grapes are poisonous to pets. Chocolate is harmful, and the sweetener xylitol, found in some sugar-free baked goods, can be deadly to dogs.",
    whatToDo:
      "Keep the feast on the table and off the floor. Skip the pie and the bones. If you want your dog to have a holiday treat, give one made for dogs. Take the trash out before the nap, and tell guests not to share from their plates. If your dog eats something on the list, call your vet or an emergency clinic right away.",
    wacoAngle:
      "Waco Animal Emergency Clinic (3901 Jack Kultgen Fwy.) handles after-hours and holiday emergencies. Save the number before Thursday: (254) 752-6100.",
    category: "Health & Safety",
    geographicScope: "Waco & McLennan County",
    publishedDate: "2026-11-20",
    urgency: "Good to Know",
    expiresAt: "2026-11-27",
    sourceUrls: [
      "https://www.avma.org/resources/pet-owners/petcare/thanksgiving-pet-safety",
    ],
    sourceNames: [
      "American Veterinary Medical Association: Thanksgiving pet safety",
    ],
    campCtaNote:
      "Full house on Thursday? Camp Clayton is open all of Pawsgiving Week, Thanksgiving Day included.",
    draft: false,
  },
];

function isExpired(item: WagWatchItem, now = new Date()): boolean {
  return Boolean(item.expiresAt && new Date(item.expiresAt) < now);
}

/** Public list — published, non-expired, newest first. Drafts never leak. */
export function getPublishedWagWatch(now = new Date()): WagWatchItem[] {
  return wagWatchItems
    .filter((item) => !item.draft && !isExpired(item, now))
    .sort(
      (a, b) =>
        new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime(),
    );
}

/** Public lookup — returns undefined for drafts/expired so they 404. */
export function getPublishedWagWatchBySlug(
  slug: string,
): WagWatchItem | undefined {
  return getPublishedWagWatch().find((item) => item.slug === slug);
}
