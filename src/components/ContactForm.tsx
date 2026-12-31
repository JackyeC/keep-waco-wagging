"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { HoneypotField } from "@/components/HoneypotField";
import { SMS_CONSENT_LABEL } from "@/lib/smsConsent";

const inputClass =
  "w-full rounded-xl border-0 bg-white px-3.5 py-2.5 text-sm text-bark ring-1 ring-inset ring-clay placeholder:text-bark-faint focus:outline-none focus:ring-2 focus:ring-sage-400 disabled:opacity-60";

const interests = [
  "Platinum Scoops",
  "Pet care",
  "Directory",
  "Sponsorship",
  "Press/community",
  "Other",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [smsConsent, setSmsConsent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const phone = String(fd.get("phone") ?? "").trim();
    const wantsSms = fd.get("smsConsent") === "yes";

    if (wantsSms && !phone) {
      setError("Please enter a phone number if you want text updates.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          interest: fd.get("interest"),
          message: fd.get("message"),
          phone,
          smsConsent: wantsSms,
          _hp: fd.get("_hp"),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setSubmitted(true);
      form.reset();
      setSmsConsent(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-card bg-sage-50 p-8 text-center ring-1 ring-inset ring-sage-200">
        <CheckCircle2 className="mx-auto h-12 w-12 text-sage-600" />
        <h3 className="mt-4 text-xl font-semibold">Thanks for reaching out.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-bark-soft">
          We&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-card bg-cream p-6 ring-1 ring-inset ring-clay/70 sm:p-8">
      <HoneypotField />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name"><input name="name" disabled={loading} className={inputClass} /></Field>
        <Field label="Email"><input name="email" type="email" required disabled={loading} className={inputClass} /></Field>
        <Field label="Interest" full>
          <select name="interest" className={inputClass} defaultValue="" disabled={loading}>
            <option value="" disabled>Choose an interest</option>
            {interests.map((interest) => <option key={interest}>{interest}</option>)}
          </select>
        </Field>
        <Field label="Phone (optional)" full>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required={smsConsent}
            disabled={loading}
            className={inputClass}
          />
        </Field>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm leading-relaxed text-bark">
            <input
              type="checkbox"
              name="smsConsent"
              value="yes"
              checked={smsConsent}
              onChange={(event) => setSmsConsent(event.target.checked)}
              disabled={loading}
              className="mt-1 h-4 w-4 shrink-0 rounded border-clay text-sage-600 focus:ring-sage-400"
            />
            <span>{SMS_CONSENT_LABEL}</span>
          </label>
          <p className="mt-2 pl-7 text-xs leading-relaxed text-bark-soft">
            See our{" "}
            <Link href="/terms" className="font-medium text-sage-700 underline-offset-2 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-medium text-sage-700 underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <Field label="Message" full><textarea name="message" rows={5} required disabled={loading} className={inputClass} /></Field>
      </div>
      {error && (
        <p className="mt-4 flex items-center gap-2 text-sm text-red-600" role="alert">
          <AlertCircle className="h-4 w-4" />
          {error}
        </p>
      )}
      <button type="submit" disabled={loading} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage-600 px-6 py-3 text-base font-semibold text-white hover:bg-sage-700 disabled:opacity-60 sm:w-auto">
        {loading ? "Sending..." : "Send message"} <Send className="h-4 w-4" />
      </button>
    </form>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return <label className={`block text-sm font-medium text-bark ${full ? "sm:col-span-2" : ""}`}>{label}<div className="mt-1.5">{children}</div></label>;
}
