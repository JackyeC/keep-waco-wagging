import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { permanentRedirects } from "@/lib/redirects";

describe("permanent redirects", () => {
  it("keeps Wag Club aliases on /wagclub", () => {
    const wagClub = permanentRedirects.find((rule) => rule.source === "/waco-wag-club");
    assert.equal(wagClub?.destination, "/wagclub");
    assert.equal(wagClub?.permanent, true);
  });

  it("sends leftover Shopify paths to /shop", () => {
    for (const source of [
      "/store",
      "/store/:path*",
      "/collections",
      "/collections/:path*",
      "/pages/shipping-and-production",
    ]) {
      const rule = permanentRedirects.find((entry) => entry.source === source);
      assert.equal(rule?.destination, "/shop", source);
      assert.equal(rule?.permanent, true, source);
    }
  });
});
