import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getPublishedWagWatch } from "@/data/wagWatch";

const EM_DASH = "\u2014";
const NOW = new Date("2026-11-29T18:00:00.000Z");

describe("December 2026 Wag Watch", () => {
  const items = getPublishedWagWatch(NOW);

  it("hides Thanksgiving, summer heat, and the finished fall concerts", () => {
    const slugs = items.map((item) => item.slug);
    assert.equal(slugs.includes("thanksgiving-table-food-and-your-dog"), false);
    assert.equal(slugs.includes("waco-dog-heat-safety"), false);
    assert.equal(slugs.includes("waco-fall-concerts-bridge-street-plaza"), false);
  });

  it("publishes dated items that each link a real source", () => {
    assert.ok(items.length >= 8);
    for (const item of items) {
      assert.match(item.publishedDate, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(item.sourceUrls && item.sourceUrls.length > 0, item.slug);
      assert.equal(item.sourceUrls?.length, item.sourceNames?.length, item.slug);
      for (const url of item.sourceUrls ?? []) {
        assert.equal(url.startsWith("https://"), true, url);
      }
      const body = [
        item.headline,
        item.shortSummary,
        item.whatHappened,
        item.whyCare,
        item.whatToDo,
        item.wacoAngle,
      ].join(" ");
      assert.equal(body.includes(EM_DASH), false, item.slug);
    }
  });
});
