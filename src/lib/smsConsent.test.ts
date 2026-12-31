import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  SMS_CONSENT_LABEL,
  appendSmsOptInToMessage,
  parseContactSmsOptIn,
} from "@/lib/smsConsent";

describe("SMS consent copy", () => {
  it("includes the 10DLC disclosures and no dash punctuation", () => {
    assert.match(SMS_CONSENT_LABEL, /Keep Waco Wagging/);
    assert.match(SMS_CONSENT_LABEL, /Message frequency varies/);
    assert.match(SMS_CONSENT_LABEL, /Msg & data rates may apply/);
    assert.match(SMS_CONSENT_LABEL, /STOP/);
    assert.match(SMS_CONSENT_LABEL, /HELP/);
    assert.match(SMS_CONSENT_LABEL, /Consent is not a condition of purchase/);
    assert.equal(SMS_CONSENT_LABEL.includes("—"), false);
    assert.equal(SMS_CONSENT_LABEL.includes("–"), false);
  });
});

describe("parseContactSmsOptIn", () => {
  it("allows a contact submission with no phone and no consent", () => {
    const result = parseContactSmsOptIn({ phone: "", smsConsent: false });
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.phone, null);
      assert.equal(result.smsConsent, false);
      assert.equal(result.smsConsentAt, null);
    }
  });

  it("requires a phone number when SMS consent is checked", () => {
    const result = parseContactSmsOptIn({ phone: "  ", smsConsent: true });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.match(result.error, /phone number/i);
    }
  });

  it("records consent, phone, and a timestamp when the visitor opts in", () => {
    const now = new Date("2026-12-31T18:00:00.000Z");
    const result = parseContactSmsOptIn({
      phone: "(254) 555-0199",
      smsConsent: true,
      now,
    });
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.phone, "(254) 555-0199");
      assert.equal(result.smsConsent, true);
      assert.equal(result.smsConsentAt, "2026-12-31T18:00:00.000Z");
    }
  });

  it("keeps an optional phone number when the visitor does not opt in", () => {
    const result = parseContactSmsOptIn({
      phone: "254-555-0100",
      smsConsent: false,
    });
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.phone, "254-555-0100");
      assert.equal(result.smsConsent, false);
      assert.equal(result.smsConsentAt, null);
    }
  });

  it("rejects a phone number that is too short to text", () => {
    const result = parseContactSmsOptIn({
      phone: "555-01",
      smsConsent: true,
    });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.match(result.error, /valid phone/i);
    }
  });

  it("treats checkbox values from JSON and form posts as consent", () => {
    const fromJson = parseContactSmsOptIn({
      phone: "2545550199",
      smsConsent: true,
    });
    const fromForm = parseContactSmsOptIn({
      phone: "2545550199",
      smsConsent: "on",
    });
    assert.equal(fromJson.ok, true);
    assert.equal(fromForm.ok, true);
    if (fromJson.ok) assert.equal(fromJson.smsConsent, true);
    if (fromForm.ok) assert.equal(fromForm.smsConsent, true);
  });
});

describe("appendSmsOptInToMessage", () => {
  it("records phone and consent beside the visitor message", () => {
    const stored = appendSmsOptInToMessage("Need a weekend sit.", {
      phone: "2545550199",
      smsConsent: true,
      smsConsentAt: "2026-12-31T18:00:00.000Z",
    });
    assert.match(stored, /Need a weekend sit/);
    assert.match(stored, /Phone: 2545550199/);
    assert.match(stored, /SMS consent: yes/);
    assert.match(stored, /SMS consent at: 2026-12-31T18:00:00.000Z/);
  });
});
