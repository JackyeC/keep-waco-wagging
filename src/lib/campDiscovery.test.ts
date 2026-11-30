import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { campClayton, getCampClaytonSchedule } from "@/data/summerDaycare";
import { cityConfig, primaryNav, servicesNav } from "@/lib/site";

function chicagoNoon(isoDate: string): Date {
  return new Date(`${isoDate}T17:00:00.000Z`);
}

describe("Camp Clayton discovery", () => {
  it("leads the header and the Dog Care list with Camp Clayton", () => {
    assert.equal(primaryNav[0]?.label, "Camp Clayton");
    assert.equal(primaryNav[0]?.href, "/camp-waco");
    assert.equal(servicesNav[0]?.label, "Camp Clayton");
    assert.equal(servicesNav[0]?.href, "/camp-waco");
    const header = readFileSync("src/components/layout/Header.tsx", "utf8");
    assert.match(header, /import \{[^}]*primaryNav[^}]*\} from "@\/lib\/site"/);
    const mobileNav = header.slice(header.indexOf('aria-label="Mobile"'));
    const bookAt = mobileNav.indexOf("Book dog care");
    const primaryAt = mobileNav.indexOf("primaryNav.map");
    assert.ok(bookAt >= 0 && primaryAt > bookAt);
  });

  it("names the current week from the real calendar", () => {
    const schedule = getCampClaytonSchedule(chicagoNoon("2026-11-30"));
    assert.equal(schedule.current?.name, "Winter Wonderland Week");
    assert.equal(schedule.current?.dateRange, "November 30 – December 4");
  });

  it("puts a current-week card and a Camp Clayton hero link on the homepage", () => {
    const page = readFileSync("src/app/page.tsx", "utf8");
    const hero = readFileSync("src/components/home/HomeHero.tsx", "utf8");
    const card = readFileSync("src/components/home/HomeCampWeek.tsx", "utf8");
    assert.match(page, /<HomeCampWeek \/>/);
    assert.match(hero, /Camp Clayton themed dog daycare in Waco/);
    assert.match(hero, /href="\/camp-waco"/);
    assert.match(card, /getCampClaytonSchedule/);
    assert.match(card, /\$35|bookingRateLine/);
    assert.equal(card.toLowerCase().includes("sold out"), false);
    assert.equal(card.toLowerCase().includes("santa"), false);
  });

  it("lists camp hours as every day, including Christmas and New Year's", () => {
    const hours = "Every day, 8 AM–6 PM, including Christmas and New Year's";
    assert.equal(campClayton.hours, hours);
    assert.equal(campClayton.bookingRateLine.includes(hours), true);
    assert.equal(campClayton.hours.toLowerCase().includes("monday"), false);
    const page = readFileSync("src/data/servicePages.ts", "utf8");
    assert.match(page, /campClayton\.hoursShort/);
    assert.equal(page.includes("Monday–Friday, 8 AM–6 PM"), false);
  });

  it("uses search phrases a dog parent would type", () => {
    const keywords: readonly string[] = cityConfig.keywords;
    assert.equal(keywords.includes("Camp Clayton"), true);
    assert.equal(keywords.includes("themed dog daycare in Waco"), true);
    assert.equal(keywords.includes("dog daycare camp Waco"), true);
  });
});
