export type DogFriendlyEvent = {
  id: string;
  title: string;
  start: string;
  end?: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  category: string;
  dogPolicy: string;
  cost: string;
  requirements?: string;
  whyShare: string;
  sourceUrl: string;
  sourceLabel: string;
  warning?: string;
  featured?: boolean;
  lastVerified: string;
};

export const dogFriendlyEvents: DogFriendlyEvent[] = [
  {
    id: "pops-buckets-bandannas-2026",
    title: "Buckets & Bandannas at Pop's Lemonade",
    start: "2026-11-10T15:00:00-06:00",
    end: "2026-11-10T18:00:00-06:00",
    dateLabel: "Tuesday, November 10",
    timeLabel: "3–6 PM",
    venue: "Pop's Lemonade Company",
    address: "3428 Franklin Ave., Waco, TX",
    category: "Dog-friendly social",
    dogPolicy:
      "Dogs are explicitly invited. Bring your pup for the photo booth and Pop's Pup Club.",
    cost:
      "No separate event admission is listed. Purchase a bucket of lemonade to receive the free Pop's Pup bandanna.",
    whyShare:
      "A genuinely dog-centered local-business outing with a photo moment and a simple reason to get out with your pup.",
    sourceUrl: "https://www.wacorestaurantweek.com/events",
    sourceLabel: "Waco Restaurant Week",
    featured: true,
    lastVerified: "2026-11-09",
  },
  {
    id: "waco-veterans-day-parade-tgpr-2026",
    title: "Waco Veterans Day Parade with Texas Great Pyrenees Rescue",
    start: "2026-11-11T11:00:00-06:00",
    dateLabel: "Wednesday, November 11",
    timeLabel: "Parade starts 11 AM · TGPR meetup time TBA",
    venue: "Downtown Waco",
    address: "Austin Avenue, Waco, TX",
    category: "Dog-friendly community parade / rescue",
    dogPolicy:
      "Texas Great Pyrenees Rescue explicitly invites people to bring their dogs and walk alongside the rescue in the parade.",
    cost: "Spectating is free. TGPR has not published a participation fee.",
    requirements:
      "TGPR's specific meetup time and assembly point are still TBA. Confirm with the rescue before planning to march.",
    whyShare:
      "Local dog parents can participate with their dogs while supporting rescue volunteers and honoring veterans.",
    sourceUrl: "https://tgpr.org/events/",
    sourceLabel: "Texas Great Pyrenees Rescue",
    warning:
      "The general parade start is confirmed for 11 AM, but TGPR's dog-walking group has not posted its own meetup time.",
    featured: true,
    lastVerified: "2026-11-09",
  },
  {
    id: "pet-circle-farmers-market-nov-14-2026",
    title: "Pet Circle at the Waco Downtown Farmers Market",
    start: "2026-11-14T09:00:00-06:00",
    end: "2026-11-14T13:00:00-06:00",
    dateLabel: "Saturday, November 14",
    timeLabel: "9 AM–1 PM",
    venue: "Waco Downtown Farmers Market",
    address: "Bridge Street Plaza · 200 E. Bridge St., Waco, TX",
    category: "Dog-friendly market / rescue outreach",
    dogPolicy:
      "Leashed dogs are welcome at the market. Clean up after your dog and give other dogs space.",
    cost: "No event admission or registration fee is listed.",
    requirements:
      "Pet Circle is scheduled for community outreach. Do not assume adoptable animals will be onsite unless Pet Circle confirms it.",
    whyShare:
      "An easy Saturday outing where dog parents can shop local with their pups and learn about Pet Circle's adoption, fostering, and animal-welfare programs.",
    sourceUrl: "https://www.petcirclewaco.org/Events",
    sourceLabel: "Pet Circle",
    featured: true,
    lastVerified: "2026-11-11",
  },
  {
    id: "dash-for-daisies-november-2026",
    title: "Dash for Daisies Dachshund Derby",
    start: "2026-11-15T12:00:00-06:00",
    dateLabel: "Sunday, November 15",
    timeLabel: "Event starts at noon · race registration 3:30–4:30 PM",
    venue: "The Will",
    address: "5984 N. State Hwy 6, Waco, TX",
    category: "Dog-specific event / dachshund derby",
    dogPolicy:
      "Dog-centered event. Bring your dachshund to race or come cheer on the weenie dogs.",
    cost: "Current November listing does not publish a race-entry fee.",
    requirements:
      "The venue notes that derby dates are subject to change, so check the current calendar before you go.",
    whyShare:
      "One of Waco's most dog-specific recurring events and a fun community outing for dachshund lovers.",
    sourceUrl: "https://www.thewillofwaco.com/themainstage",
    sourceLabel: "The Will",
    warning:
      "An older November 8 event page is still online. The Will's current featured calendar shows November 15.",
    featured: true,
    lastVerified: "2026-11-11",
  },
  {
    id: "richland-mall-pet-photos-santa-2026",
    title: "Pet Photos with Santa",
    start: "2026-11-16T10:00:00-06:00",
    end: "2026-12-14T20:00:00-06:00",
    dateLabel: "Mondays, November 30–December 14",
    timeLabel: "Appointment times vary",
    venue: "Richland Mall",
    address: "6001 W. Waco Dr., Waco, TX",
    category: "Holiday pet photos",
    dogPolicy:
      "Pets are explicitly invited for dedicated Santa photo sessions.",
    cost: "Photo-package pricing is shown during booking.",
    requirements:
      "Advance reservations are recommended so you can choose a preferred date and time.",
    whyShare:
      "A pet-specific holiday tradition with multiple dates, giving Waco families time to plan instead of scrambling at the last minute.",
    sourceUrl:
      "https://www.richlandmall.com/store/santas_workshop/event/pet-photos-with-santa",
    sourceLabel: "Richland Mall",
    featured: true,
    lastVerified: "2026-11-28",
  },
  {
    id: "pet-circle-petco-adoption-nov-21-2026",
    title: "Pet Circle Adoption Event at Petco",
    start: "2026-11-21T14:00:00-06:00",
    end: "2026-11-21T17:00:00-06:00",
    dateLabel: "Saturday, November 21",
    timeLabel: "2–5 PM",
    venue: "Petco, Central Texas Marketplace",
    address: "2404 W. Loop 340, Waco, TX",
    category: "Adoption event / rescue",
    dogPolicy:
      "Adoptable shelter dogs will be onsite. Petco is a pet store, so leashed dogs are generally welcome inside. Give the shelter dogs space.",
    cost: "No event admission is listed. Adoption fees apply if you adopt.",
    requirements:
      "If you bring your own dog to meet a possible new sibling, ask Pet Circle staff how they want to handle the introduction.",
    whyShare:
      "A low-key way to meet adoptable Waco shelter dogs on a Saturday afternoon, or to bring the friend who keeps saying maybe someday.",
    sourceUrl: "https://www.petcirclewaco.org/Events",
    sourceLabel: "Pet Circle",
    featured: true,
    lastVerified: "2026-11-20",
  },
  {
    id: "pet-circle-half-price-adoptions-nov-21-2026",
    title: "Half Price Adoptions at Pet Circle",
    start: "2026-11-21T10:00:00-06:00",
    end: "2026-11-21T17:00:00-06:00",
    dateLabel: "Saturday, November 21",
    timeLabel: "10 AM–5 PM",
    venue: "Pet Circle Regional Animal Center",
    address: "2032 Circle Road, Waco, TX",
    category: "Adoption event / rescue",
    dogPolicy:
      "This is a shelter visit to meet adoptable dogs and cats. Leave your own dog at home unless Pet Circle staff ask you to bring them for a meet.",
    cost: "Adoption fees are 50% off on weekends.",
    whyShare:
      "Half price adoption fees every weekend make this a good time to meet the dogs waiting at Waco's shelter.",
    sourceUrl: "https://www.petcirclewaco.org/Events",
    sourceLabel: "Pet Circle",
    lastVerified: "2026-11-20",
  },
  {
    id: "dash-for-daisies-december-2026",
    title: "Dash for Daisies Dachshund Derby",
    start: "2026-12-13T12:00:00-06:00",
    end: "2026-12-13T20:00:00-06:00",
    dateLabel: "Sunday, December 13",
    timeLabel: "12 PM–8 PM · registration 3:30–4:30 PM · racing begins 5 PM",
    venue: "The Will",
    address: "5984 N. State Hwy 6, Waco, TX",
    category: "Dog-specific event / dachshund derby",
    dogPolicy:
      "Free to enter. All dogs are welcome to hang out, and only dachshunds race.",
    cost: "Free to enter.",
    requirements:
      "Check The Will's current event page before you go in case the race schedule changes.",
    whyShare:
      "A December return of one of Waco's most dog-specific recurring events and a fun outing for dachshund families and spectators.",
    sourceUrl:
      "https://www.thewillofwaco.com/event-details-registration/dash-for-daisies-dachshund-derby-weenie-dog-races-2026-12-13-12-00",
    sourceLabel: "The Will",
    featured: true,
    lastVerified: "2026-11-28",
  },
  {
    id: "waco-wonderland-2026",
    title: "Waco Wonderland",
    start: "2026-12-04T17:00:00-06:00",
    end: "2026-12-06T18:00:00-06:00",
    dateLabel: "Friday–Sunday, December 4–6",
    timeLabel: "Fri 5–10 PM · Sat 10 AM–9 PM · Sun noon–6 PM",
    venue: "Heritage Square",
    address: "300 Austin Ave., Waco, TX",
    category: "Dog-friendly holiday festival",
    dogPolicy:
      "Well-behaved, leashed dogs are explicitly welcome at Waco Wonderland.",
    cost:
      "Admission is free. Attraction wristbands are optional and sold separately.",
    requirements:
      "Bring a leash and plan around crowds, weather, noise, and your individual dog's comfort level.",
    whyShare:
      "A major Waco holiday tradition where dogs are officially welcome, with a clear safety note dog parents should know before choosing a day.",
    sourceUrl: "https://www.wacowonderland.com/contact",
    sourceLabel: "Waco Wonderland",
    warning:
      "Organizers do not recommend bringing dogs Friday evening because of the fireworks show. Saturday or Sunday are the better dog options.",
    featured: true,
    lastVerified: "2026-11-28",
  },
  {
    id: "pet-circle-half-price-adoptions-weekends-nov-dec-2026",
    title: "Half Price Adoptions Every Weekend",
    start: "2026-11-28T10:00:00-06:00",
    end: "2026-12-27T17:00:00-06:00",
    dateLabel: "Weekends, November 28–December 27",
    timeLabel: "Sat 10 AM–5 PM · Sun 1–5 PM",
    venue: "Pet Circle Regional Animal Center",
    address: "2032 Circle Road, Waco, TX",
    category: "Adoption event / rescue",
    dogPolicy:
      "This is a shelter visit. Leave your own dog at home unless staff ask you to bring them for a meet.",
    cost: "All adoptions $12.",
    whyShare:
      "Weekend adoption fees are $12 through December 27, which makes this a good stretch of Saturdays and Sundays to meet the dogs and cats waiting at Waco's shelter.",
    sourceUrl: "https://www.petcirclewaco.org/Events",
    sourceLabel: "Pet Circle",
    lastVerified: "2026-11-29",
  },
  {
    id: "pet-circle-first-friday-free-adoptions-dec-2026",
    title: "First Friday FREE Adoptions",
    start: "2026-12-04T12:00:00-06:00",
    end: "2026-12-04T18:00:00-06:00",
    dateLabel: "Friday, December 4",
    timeLabel: "12–6 PM",
    venue: "Pet Circle Regional Animal Center",
    address: "2032 Circle Road, Waco, TX",
    category: "Adoption event / rescue",
    dogPolicy:
      "This is a shelter visit. Leave your own dog at home unless staff ask you to bring them for a meet.",
    cost: "Adoption fees are waived.",
    whyShare:
      "On the first Friday of the month, Pet Circle waives adoption fees, so December 4 is a straightforward day to meet animals at the shelter.",
    sourceUrl: "https://www.petcirclewaco.org/Events/First-Friday",
    sourceLabel: "Pet Circle",
    lastVerified: "2026-11-29",
  },
  {
    id: "doggie-day-at-the-will-dec-6-2026",
    title: "Doggie Day at The Will",
    start: "2026-12-06T12:00:00-06:00",
    end: "2026-12-06T20:00:00-06:00",
    dateLabel: "Sunday, December 6",
    timeLabel: "12 to 8 PM",
    venue: "The Will",
    address: "5984 N. State Hwy 6, Waco, TX",
    category: "Dogs welcome social",
    dogPolicy:
      "Well behaved dogs are welcome. Keep yours leashed and give other dogs space.",
    cost: "No event admission is listed.",
    requirements:
      "Event details can change, so check The Will's listing before you go.",
    whyShare:
      "Brunch, live music, and a vendor market make for an easy Sunday out with your pup. It is also the last Sunday of the series, so it is a good one to catch.",
    sourceUrl:
      "https://www.thewillofwaco.com/event-details-registration/doggie-day-at-the-will-every-sunday-2026-08-23-12-00",
    sourceLabel: "The Will",
    featured: true,
    lastVerified: "2026-12-02",
  },
  {
    id: "pet-circle-downtown-farmers-market-dec-12-2026",
    title: "Pet Circle at the Downtown Farmers Market",
    start: "2026-12-12T09:00:00-06:00",
    end: "2026-12-12T13:00:00-06:00",
    dateLabel: "Saturday, December 12",
    timeLabel: "9 AM–1 PM",
    venue: "Waco Downtown Farmers Market",
    address: "200 E. Bridge St., Waco, TX",
    category: "Dog-friendly market / rescue outreach",
    dogPolicy:
      "The market is dog-friendly on leash. Pet Circle's stop is an outreach booth, so don't assume adoptable animals will be onsite.",
    cost: "Free.",
    requirements:
      "Outreach booth only. Do not claim or expect adoptable animals onsite.",
    whyShare:
      "A Saturday market stop where you can shop local with a leashed dog and talk with Pet Circle about their programs and how to support the shelter.",
    sourceUrl: "https://www.petcirclewaco.org/Events/Farmers-Market",
    sourceLabel: "Pet Circle",
    lastVerified: "2026-11-29",
  },
  {
    id: "pet-circle-petco-adoption-dec-19-2026",
    title: "Petco Adoption Event",
    start: "2026-12-19T14:00:00-06:00",
    end: "2026-12-19T17:00:00-06:00",
    dateLabel: "Saturday, December 19",
    timeLabel: "2–5 PM",
    venue: "Petco, Central Texas Marketplace",
    address: "2404 W. Loop 340, Waco, TX",
    category: "Adoption event / rescue",
    dogPolicy:
      "Adoptable shelter dogs will be onsite. This listing does not say whether to bring your own dog.",
    cost: "Adoptions are half price, $12.",
    whyShare:
      "A Saturday afternoon to meet adoptable Pet Circle shelter dogs at Petco, with adoptions half price at $12.",
    sourceUrl: "https://www.petcirclewaco.org/Events",
    sourceLabel: "Pet Circle",
    lastVerified: "2026-12-16",
  },
  {
    id: "pet-circle-microchip-vaccination-dec-20-2026",
    title: "Microchip & Vaccination Event",
    start: "2026-12-20T10:00:00-06:00",
    end: "2026-12-20T12:00:00-06:00",
    dateLabel: "Sunday, December 20",
    timeLabel: "10 AM–12 PM",
    venue: "Pet Circle Regional Animal Center",
    address: "2032 Circle Road, Waco, TX",
    category: "Pet microchip and vaccine clinic",
    dogPolicy:
      "Bring your dog: Pet Circle offers free microchips, free rabies shots for pets already spayed or neutered, and free DAPP shots for pets of City of Waco residents. Rabies shots are $10 if the pet is not spayed or neutered, or lives outside city limits.",
    cost: "Free microchips for City of Waco residents' pets.",
    whyShare:
      "A Sunday morning clinic where City of Waco pet owners can bring their dogs for a free microchip and vaccines.",
    sourceUrl: "https://www.petcirclewaco.org/Events",
    sourceLabel: "Pet Circle",
    lastVerified: "2026-12-16",
  },
  {
    id: "doggie-day-will-dash-for-daisies-jan-10-2027",
    title: "Doggie Day at The Will – Dash for the Daisies",
    start: "2027-01-10T12:00:00-06:00",
    end: "2027-01-10T20:00:00-06:00",
    dateLabel: "Sunday, January 10",
    timeLabel: "Doggie fun all day · Dachshund Derby races begin 5:30 PM",
    venue: "The Will",
    address: "5984 N. State Hwy 6, Waco, TX",
    category: "Dog-specific event / dachshund derby",
    dogPolicy:
      "Bring your four-legged friends. Puppy pools, treats, and dog activities run all day, and only dachshunds race.",
    cost: "Free microchipping by Bosque Animal Rescue Kennels; donations encouraged.",
    whyShare:
      "The monthly Dash for the Daisies Dachshund Derby and Doggie Day returns, with puppy pools and activities for all dogs and free microchipping from Bosque Animal Rescue Kennels.",
    sourceUrl: "https://destinationwaco.org/event/doggie-day-at-the-will-dash-for-daisies/",
    sourceLabel: "Destination Waco",
    lastVerified: "2026-12-16",
  },
];

export function getUpcomingEvents(now: Date = new Date()): DogFriendlyEvent[] {
  const nowMs = now.getTime();

  return dogFriendlyEvents
    .filter((event) => {
      const endMs = Date.parse(event.end ?? event.start);
      return endMs >= nowMs;
    })
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}
