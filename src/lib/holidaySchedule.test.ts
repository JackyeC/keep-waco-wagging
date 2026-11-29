import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  holidayCare,
  holidayRealPhotos,
  holidayStatusLabel,
  holidayWindows,
  getHolidayStatus,
  photoPlaceholders,
  stayReportClosings,
} from "@/data/holidaySchedule";
import { daycareThemes, getDaycareWeekStatus } from "@/data/summerDaycare";
import { cityConfig } from "@/lib/site";

function chicagoNoon(isoDate: string): Date {
  return new Date(`${isoDate}T17:00:00.000Z`);
}

const EM_DASH = "\u2014";

describe("2026 holiday boarding windows", () => {
  const byId = Object.fromEntries(holidayWindows.map((window) => [window.id, window]));

  it("marks Thanksgiving done on November 29, 2026 and keeps the later holidays bookable", () => {
    const now = chicagoNoon("2026-11-29");
    assert.equal(getHolidayStatus(byId.thanksgiving, now), "done");
    assert.equal(holidayStatusLabel(byId.thanksgiving, now), "Wrapped");
    assert.equal(getHolidayStatus(byId.hanukkah, now), "upcoming");
    assert.equal(getHolidayStatus(byId.christmas, now), "upcoming");
    assert.equal(holidayStatusLabel(byId.christmas, now), "Spots filling up");
    assert.equal(getHolidayStatus(byId["new-years"], now), "upcoming");
  });

  it("treats Hanukkah as current from December 4 through December 12", () => {
    assert.equal(getHolidayStatus(byId.hanukkah, chicagoNoon("2026-12-04")), "now");
    assert.equal(getHolidayStatus(byId.hanukkah, chicagoNoon("2026-12-12")), "now");
    assert.equal(getHolidayStatus(byId.hanukkah, chicagoNoon("2026-12-13")), "done");
  });

  it("uses the Christmas boarding window and the New Year's overnight", () => {
    assert.equal(byId.christmas.startsOn, "2026-12-24");
    assert.equal(byId.christmas.endsOn, "2026-12-26");
    assert.equal(getHolidayStatus(byId.christmas, chicagoNoon("2026-12-25")), "now");
    assert.equal(byId["new-years"].startsOn, "2026-12-31");
    assert.equal(byId["new-years"].endsOn, "2027-01-01");
    assert.equal(getHolidayStatus(byId["new-years"], chicagoNoon("2027-01-01")), "now");
    assert.equal(getHolidayStatus(byId["new-years"], chicagoNoon("2027-01-02")), "done");
  });

  it("states the direct holiday rate, daycare hours, and who books where", () => {
    assert.equal(holidayCare.directNightly, "$40 a night");
    assert.equal(holidayCare.holidayNightAddOn, "+$10 a night");
    assert.equal(holidayCare.daycareRate, "$37 per dog per day");
    assert.match(holidayCare.daycareHours, /Monday through Friday, 8 AM to 6 PM/);
    assert.match(holidayCare.meetAndGreet, /meet and greet is required/);
    assert.equal(holidayCare.roverUrl, "https://www.rover.com/sit/jackyc91388");
    assert.equal(holidayCare.roverUrl, cityConfig.rover.referralUrl);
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
      ...Object.values(stayReportClosings),
    ];
    for (const body of bodies) {
      assert.equal(body.includes(EM_DASH), false, body);
    }
  });
});

describe("stay report closings", () => {
  it("uses the owner's Thanksgiving, Christmas, and Hanukkah lines", () => {
    assert.equal(
      stayReportClosings.thanksgiving,
      "Thanks for trusting us with [Dog] over Thanksgiving! Want [him/her] back? Book [Dog]'s next stay with us on Rover anytime. And if you have a minute, a review there means the world to a small Waco family business. 💜",
    );
    assert.equal(
      stayReportClosings.christmas,
      "Thanks for trusting us with [Dog]! Christmas spots are filling up fast, so if you're traveling for the holidays, book [Dog]'s stay with us on Rover soon. A review there would mean the world to our little Waco family business, too. 💜",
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
