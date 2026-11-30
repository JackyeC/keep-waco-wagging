import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  holidayCare,
  holidayRealPhotos,
  holidayScheduleLead,
  holidayStatusLabel,
  holidayWindows,
  getHolidayStatus,
  photoPlaceholders,
  stayReportClosings,
} from "@/data/holidaySchedule";
import { campClayton, daycareThemes, getDaycareWeekStatus, holidayPortraitRateNote } from "@/data/summerDaycare";
import { roverPrices, roverPublicStartingRates } from "@/data/rover";
import { cityConfig } from "@/lib/site";

function chicagoNoon(isoDate: string): Date {
  return new Date(`${isoDate}T17:00:00.000Z`);
}

const EM_DASH = "\u2014";

describe("2026 holiday boarding windows", () => {
  const byId = Object.fromEntries(holidayWindows.map((window) => [window.id, window]));

  it("marks Thanksgiving done on November 29, 2026 and keeps later holidays on the calendar", () => {
    const now = chicagoNoon("2026-11-29");
    assert.equal(getHolidayStatus(byId.thanksgiving, now), "done");
    assert.equal(holidayStatusLabel(byId.thanksgiving, now), "Wrapped");
    assert.equal(getHolidayStatus(byId.hanukkah, now), "upcoming");
    assert.equal(getHolidayStatus(byId.christmas, now), "upcoming");
    assert.equal(holidayStatusLabel(byId.christmas, now), "Filling up");
    assert.equal(byId.christmas.booked, true);
    assert.equal(getHolidayStatus(byId["new-years"], now), "upcoming");
    assert.equal(holidayStatusLabel(byId["new-years"], now), "On the calendar");
  });

  it("treats Hanukkah as current from December 4 through December 12", () => {
    assert.equal(getHolidayStatus(byId.hanukkah, chicagoNoon("2026-12-04")), "now");
    assert.equal(getHolidayStatus(byId.hanukkah, chicagoNoon("2026-12-12")), "now");
    assert.equal(getHolidayStatus(byId.hanukkah, chicagoNoon("2026-12-13")), "done");
  });

  it("uses the booked Christmas nights and the New Year's overnight", () => {
    assert.equal(byId.christmas.startsOn, "2026-12-23");
    assert.equal(byId.christmas.endsOn, "2026-12-27");
    assert.equal(byId.christmas.dateLabel, "Wednesday, December 23 through Sunday, December 27, 2026");
    assert.equal(getHolidayStatus(byId.christmas, chicagoNoon("2026-12-22")), "upcoming");
    assert.equal(holidayStatusLabel(byId.christmas, chicagoNoon("2026-12-22")), "Filling up");
    assert.equal(getHolidayStatus(byId.christmas, chicagoNoon("2026-12-23")), "now");
    assert.equal(holidayStatusLabel(byId.christmas, chicagoNoon("2026-12-25")), "Filling up");
    assert.equal(getHolidayStatus(byId.christmas, chicagoNoon("2026-12-27")), "now");
    assert.equal(getHolidayStatus(byId.christmas, chicagoNoon("2026-12-28")), "done");
    assert.equal(holidayStatusLabel(byId.christmas, chicagoNoon("2026-12-28")), "Wrapped");
    assert.equal(byId["new-years"].startsOn, "2026-12-31");
    assert.equal(byId["new-years"].endsOn, "2027-01-01");
    assert.equal(getHolidayStatus(byId["new-years"], chicagoNoon("2027-01-01")), "now");
    assert.equal(getHolidayStatus(byId["new-years"], chicagoNoon("2027-01-02")), "done");
  });

  it("states the Rover boarding total, daycare hours, and who books where", () => {
    assert.equal(holidayCare.publicNightly, "$50 per night, fees included");
    assert.equal(
      holidayCare.holidayPricingNote,
      "Holiday pricing is shown on Rover at booking.",
    );
    assert.equal(roverPublicStartingRates.boarding, "From $50 per night on Rover, fees included");
    assert.equal(roverPrices.boarding.standard, "$50 per night");
    assert.equal("holiday" in roverPrices.boarding, false);
    assert.equal("holiday" in roverPrices.daycare, false);
    assert.equal(roverPrices.daycare.standard, "$35 per day");
    assert.equal(holidayCare.daycareRate, "$35 per dog per day");
    assert.match(
      holidayCare.daycareHours,
      /every day, 8 AM to 6 PM, including Christmas and New Year's/,
    );
    assert.equal(holidayCare.daycareHours.toLowerCase().includes("monday"), false);
    assert.match(holidayCare.meetAndGreet, /meet and greet is required/);
    assert.equal(holidayCare.roverUrl, "https://www.rover.com/sit/jackyc91388");
    assert.equal(holidayCare.roverUrl, cityConfig.rover.referralUrl);
  });

  it("says Christmas boarding is filling up and points people to camp days", () => {
    assert.equal(
      holidayScheduleLead,
      "Thanksgiving is wrapped, and Christmas boarding is filling up. Hanukkah and New Year's are the boarding windows still ahead. If you need care over Christmas, ask about camp days.",
    );
    assert.equal(
      byId.christmas.summary,
      "Christmas boarding is filling up. Ask about camp days! 💜",
    );
    assert.equal(byId.christmas.summary.toLowerCase().includes("book your"), false);
    const santa = daycareThemes.find((theme) => theme.name === "Santa Paws Week");
    assert.ok(santa);
    assert.equal(
      santa.note,
      "Winter solstice is Monday, December 21. Christmas boarding is filling up for December 23 through 27. Ask about camp days! 💜 Camp is open Christmas Day.",
    );
    const newYearCamp = daycareThemes.find((theme) => theme.name === "New Year's Paw-ty Week");
    assert.ok(newYearCamp);
    assert.match(newYearCamp.note ?? "", /Camp is open New Year's Day/);
    assert.equal((newYearCamp.note ?? "").includes("$10"), false);
    assert.match(campClayton.bookingNote, /\$35 per day, including holidays and peak dates/);
    assert.equal(campClayton.bookingNote.includes("$45"), false);
    assert.match(holidayPortraitRateNote, /included in the day rate/);
    assert.equal(holidayPortraitRateNote.includes("\u2014"), false);
    assert.equal(byId["new-years"].summary.includes("$10"), false);
    assert.match(byId["new-years"].summary, /Holiday pricing is shown on Rover at booking/);
    for (const body of [holidayScheduleLead, byId.christmas.summary, santa.note ?? "", stayReportClosings.christmas]) {
      assert.equal(body.toLowerCase().includes("filling up"), true, body);
      assert.equal(body.toLowerCase().includes("booked"), false, body);
      assert.equal(body.toLowerCase().includes("spots"), false, body);
    }
    assert.equal(holidayStatusLabel(byId.christmas).toLowerCase().includes("booked"), false);
  });

  it("rolls Pawsgiving week off the live camp calendar after Thanksgiving", () => {
    const pawsgiving = daycareThemes.find((theme) => theme.name === "Pawsgiving Week");
    assert.ok(pawsgiving);
    assert.equal(getDaycareWeekStatus(pawsgiving, chicagoNoon("2026-11-29")), "past");
    assert.match(pawsgiving.note ?? "", /wrapped/i);
  });

  it("keeps holiday body copy free of em dashes", () => {
    const bodies = [
      ...holidayWindows.map((window) => window.summary),
      ...holidayWindows.map((window) => window.dateLabel),
      holidayCare.meetAndGreet,
      holidayCare.existingClients,
      holidayCare.newCustomers,
      holidayScheduleLead,
      ...Object.values(stayReportClosings),
    ];
    for (const body of bodies) {
      assert.equal(body.includes(EM_DASH), false, body);
    }
  });
});

describe("stay report closings", () => {
  it("uses the approved Thanksgiving, Christmas, and Hanukkah lines", () => {
    assert.equal(
      stayReportClosings.thanksgiving,
      "Thanks for trusting us with [Dog] over Thanksgiving! Want [him/her] back? Book [Dog]'s next stay with us on Rover anytime. And if you have a minute, a review there means the world to a small Waco family business. 💜",
    );
    assert.equal(
      stayReportClosings.christmas,
      "Thanks for trusting us with [Dog]! Christmas boarding is filling up. Ask about camp days at keepwacowagging.com/camp-waco. A review on Rover would mean the world to our little Waco family business, too. 💜",
    );
    assert.equal(
      stayReportClosings.hanukkah,
      "Thanks for trusting us with [Dog]! If you're traveling for Hanukkah (Dec 4–12), we'd love to have [Dog] back. Book with us on Rover anytime, and a review there means the world to our little Waco family business. 💜",
    );
  });
});

describe("photo placeholders", () => {
  it("keeps scrapbook slots open and labels holiday art as illustration", () => {
    assert.equal(photoPlaceholders.length, 3);
    for (const placeholder of photoPlaceholders) {
      assert.equal(placeholder.page, "Go-home scrapbook");
      assert.match(placeholder.need, /DOGS album/);
      assert.equal(placeholder.need.includes("Shiloh"), false);
      assert.equal(placeholder.need.includes("Stella"), false);
      assert.equal(placeholder.need.includes("Diesel"), false);
      assert.equal(placeholder.need.includes("Freddie"), false);
    }
    for (const photo of holidayRealPhotos) {
      assert.equal(photo.alt.includes("Shiloh"), false);
      assert.equal(photo.caption.includes("Shiloh"), false);
      assert.equal(photo.src.toLowerCase().includes("yappy"), false);
      assert.equal(photo.caption.toLowerCase().includes("yappy"), false);
    }
    for (const window of holidayWindows) {
      if (!window.artwork) continue;
      assert.match(window.artwork.src, /illustration\.webp$/);
      assert.match(window.artwork.alt, /illustration/i);
      assert.match(window.artwork.alt, /not a photograph of a client dog/i);
      assert.equal(window.artwork.alt.includes("Shiloh"), false);
    }
  });
});
