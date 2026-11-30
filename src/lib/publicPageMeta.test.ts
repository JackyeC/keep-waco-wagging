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

  it("names boarding, daycare, and pet waste removal on the homepage", () => {
    const description = publicPageMeta.home.description.toLowerCase();
    assert.equal(description.includes("waco"), true);
    assert.equal(description.includes("boarding"), true);
    assert.equal(description.includes("daycare"), true);
    assert.equal(description.includes("pet waste removal"), true);
  });
});
