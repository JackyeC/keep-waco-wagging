import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { daytimeCare, daycareAskPath } from "@/data/careVisit";
import { getPetCareLanding } from "@/data/petCareLandings";
import { cityConfig, ctas } from "@/lib/site";
import { roverCredentialsLine } from "@/lib/roverCredentials";

const EM_DASH = "\u2014";

describe("verified Rover social proof", () => {
  it("uses the current public line and does not print the old review total", () => {
    assert.equal(cityConfig.trustSignals.repeatClients, 62);
    assert.equal(
      roverCredentialsLine,
      "5.0 on Rover · Star Sitter · 62 repeat clients",
    );
    assert.equal(roverCredentialsLine.includes("125"), false);
    assert.equal(roverCredentialsLine.includes("51"), false);
    assert.equal(roverCredentialsLine.includes(EM_DASH), false);
  });
});

describe("daycare ask path", () => {
  it("keeps boarding on Rover and daycare on the contact form", () => {
    const boarding = getPetCareLanding("dog-boarding-waco-tx");
    const daycare = getPetCareLanding("dog-daycare-waco-tx");

    assert.equal(ctas.bookPetCare.href, cityConfig.rover.profileUrl);
    assert.equal(boarding.hero.primaryCta.href, cityConfig.rover.profileUrl);
    assert.equal(ctas.askAboutDaycare.href, daycareAskPath);
    assert.equal(daycare.hero.primaryCta.href, daycareAskPath);
    assert.equal(daycare.hero.secondaryCta.href, cityConfig.rover.profileUrl);
    assert.equal(daycare.hero.startingRate, daytimeCare.rate);
    assert.equal(daycare.pricing.title, "Daycare rates");
    assert.equal(daycare.pricing.intro.includes("confirmed on Rover"), false);
    assert.equal(daycare.pricing.note.includes("confirmed on Rover"), false);
    assert.match(daycare.pricing.intro, /Ask Jackye and Todd/);
    assert.equal(ctas.getScoopingQuote.href, cityConfig.sponsor.bookingUrl);
  });

  it("publishes the same daytime hours on daycare and does not invent a cap", () => {
    const daycare = getPetCareLanding("dog-daycare-waco-tx");
    const blob = JSON.stringify({ daytimeCare, daycare });
    assert.match(daytimeCare.hours, /Every day, including weekends, Christmas, and New Year's/);
    assert.match(daytimeCare.hours, /8 AM to 6 PM/);
    assert.match(daytimeCare.rate, /\$35 per dog per day/);
    assert.match(daytimeCare.handoff, /handoff at the door/);
    assert.equal(blob.includes("China Spring"), false);
    assert.equal(blob.includes("Lake Highlands"), false);
    assert.equal(blob.includes("10-dog"), false);
    assert.equal(blob.includes("sold out"), false);
    assert.equal(blob.includes(EM_DASH), false);
  });
});
