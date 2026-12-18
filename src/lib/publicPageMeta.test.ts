import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { publicPageMeta } from "@/lib/publicPageMeta";

const pages = Object.values(publicPageMeta);

describe("audited page titles and descriptions", () => {
  it("keeps titles within a search-result length and descriptions in the 140-160 range", () => {
    for (const page of pages) {
      assert.ok(page.title.length <= 60, `${page.title} (${page.title.length})`);
      assert.ok(
        page.description.length >= 140 && page.description.length <= 160,
        `${page.description} (${page.description.length})`,
      );
      assert.equal(page.description.includes("—"), false, page.description);
      assert.equal(page.description.includes("–"), false, page.description);
    }
  });

  it("names Camp Clayton and themed dog daycare on the homepage", () => {
    const description = publicPageMeta.home.description;
    const lower = description.toLowerCase();
    assert.ok(description.length <= 155, `${description.length}`);
    assert.equal(lower.includes("camp clayton"), true);
    assert.equal(lower.includes("themed dog daycare in waco"), true);
    assert.equal(lower.includes("boarding"), true);
    assert.equal(lower.includes("daycare"), true);
    assert.equal(lower.includes("pet waste removal"), true);
    assert.equal(publicPageMeta.home.title.toLowerCase().includes("camp clayton"), true);
  });
});
