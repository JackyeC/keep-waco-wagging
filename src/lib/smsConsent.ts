/** Visible SMS opt-in wording for the contact form and 10DLC campaign records. */
export const SMS_CONSENT_LABEL =
  "Yes, text me about my booking and account updates from Keep Waco Wagging. Message frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.";

export type ContactSmsOptIn =
  | {
      ok: true;
      phone: string | null;
      smsConsent: boolean;
      smsConsentAt: string | null;
    }
  | { ok: false; error: string };

const PHONE_MAX = 40;

export function parseSmsConsentFlag(value: unknown): boolean {
  if (value === true) return true;
  if (typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "true" || normalized === "on" || normalized === "yes" || normalized === "1";
}

export function normalizeContactPhone(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, PHONE_MAX);
}

export function isValidContactPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function parseContactSmsOptIn(input: {
  phone?: unknown;
  smsConsent?: unknown;
  now?: Date;
}): ContactSmsOptIn {
  const phone = normalizeContactPhone(input.phone);
  const smsConsent = parseSmsConsentFlag(input.smsConsent);

  if (smsConsent && !phone) {
    return {
      ok: false,
      error: "Please enter a phone number if you want text updates.",
    };
  }

  if (phone && !isValidContactPhone(phone)) {
    return {
      ok: false,
      error: "Please enter a valid phone number.",
    };
  }

  return {
    ok: true,
    phone: phone || null,
    smsConsent,
    smsConsentAt: smsConsent ? (input.now ?? new Date()).toISOString() : null,
  };
}

/** Keep the visitor message readable if SMS columns are not on the table yet. */
export function appendSmsOptInToMessage(
  message: string,
  optIn: { phone: string | null; smsConsent: boolean; smsConsentAt: string | null },
): string {
  const lines = [
    message,
    "",
    `Phone: ${optIn.phone ?? "(not provided)"}`,
    `SMS consent: ${optIn.smsConsent ? "yes" : "no"}`,
  ];
  if (optIn.smsConsentAt) {
    lines.push(`SMS consent at: ${optIn.smsConsentAt}`);
  }
  return lines.join("\n");
}
