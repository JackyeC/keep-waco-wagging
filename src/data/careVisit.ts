/**
 * Shared daytime-care facts for daycare, Camp Clayton, and boarding pages.
 * Hours and the first-visit handoff are owner-confirmed. Packing lists are
 * the items already published on the service pages. Do not add policies here.
 */

/** Daycare and Camp Clayton questions come here, not to an Away Rover service. */
export const daycareAskPath = "/contact?interest=daycare";

export const daytimeCare = {
  /** Same home, same hours. Camp Clayton only adds the weekly theme. */
  sameService:
    "Daycare and Camp Clayton are the same home-based daytime care in Waco. Camp Clayton adds a weekly theme. The hours and the day rate are the same for both.",
  hours:
    "Every day, including weekends, Christmas, and New Year's, 8 AM to 6 PM",
  hoursShort: "Every day · 8 AM to 6 PM",
  rate: "$35 per dog per day",
  dropOff: "Drop-off and pickup are during open hours, 8 AM to 6 PM.",
  handoff:
    "The first visit is a quick handoff at the door. New visitors do not walk the property, because that upsets the other dogs. Jackye and Todd orient the guest dog themselves.",
} as const;

export const boardingArrival =
  "Boarding is overnight. Arrival and pickup times are confirmed when you request the stay on Rover.";

/** Already published on the daycare page. */
export const daycareBringItems = [
  "Leash / harness for handoff",
  "Food if your dog eats during daycare hours",
  "Medication with dosing notes (if needed)",
  "Any written routine or trigger notes",
] as const;

/** Already published on the boarding page. */
export const boardingBringItems = [
  "Their normal food (enough for the full stay)",
  "Feeding instructions",
  "Medications and medication instructions, when applicable",
  "Collar or harness and leash",
  "Their crate",
  "Routine / care notes",
  "Emergency contact information",
] as const;
