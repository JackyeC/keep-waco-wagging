import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/ui/Section";
import { servicePageMetadata } from "@/lib/metadata";
import { cityConfig } from "@/lib/site";

export const metadata: Metadata = servicePageMetadata(
  "/terms",
  "Terms & Conditions",
  `The terms and conditions for using ${cityConfig.name}, presented by Platinum Scoops in Waco, TX.`,
);

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title="Terms & conditions"
        description="The basic rules for using Keep Waco Wagging, including our SMS messaging program."
        tone="sage"
      />
      <Section tone="paper">
        <div className="mx-auto max-w-3xl space-y-8 rounded-card bg-white p-7 text-sm leading-relaxed text-bark-soft ring-1 ring-inset ring-clay/70">
          <p>
            Keep Waco Wagging (&ldquo;we,&rdquo; &ldquo;us&rdquo;) is a local
            Waco dog-parent resource presented by {cityConfig.legalEntity},
            based in {cityConfig.homeCity}, {cityConfig.stateAbbr}. By using{" "}
            <a
              href={cityConfig.url}
              className="text-wag-sage underline-offset-2 hover:underline"
            >
              {cityConfig.url.replace(/^https?:\/\//, "")}
            </a>
            , you agree to these terms. If you do not agree, please do not use
            the site.
          </p>

          <div>
            <h2 className="text-lg font-semibold text-bark">Using the site</h2>
            <p className="mt-2">
              You agree to use the site for lawful purposes and not to interfere
              with its operation, submit false information through our forms, or
              misuse the contact, booking, directory, and community features.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Pet care services</h2>
            <p className="mt-2">
              Pet care, including boarding, daycare, and pet waste removal, is
              provided by Platinum Scoops. Service bookings, scheduling, pricing,
              and any related agreements are handled directly with Platinum
              Scoops and are subject to availability.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Shopping &amp; merchandise</h2>
            <p className="mt-2">
              Merchandise sold through our shop is fulfilled through Shopify.
              Checkout, payment, and shipping happen on Shopify and its payment
              partners under their terms. Prices and product availability can
              change without notice.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Affiliate links</h2>
            <p className="mt-2">
              Some product links in our gear guide are Amazon affiliate links,
              and we may earn a commission at no extra cost to you. See our{" "}
              <Link
                href="/affiliate-disclosure"
                className="text-wag-sage underline-offset-2 hover:underline"
              >
                affiliate &amp; sponsorship disclosure
              </Link>{" "}
              for details.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Community submissions</h2>
            <p className="mt-2">
              When you submit a place, review, pet photo, or other content, you
              confirm that you have the right to share it and that it is
              accurate. We may edit, decline, or remove submissions, and
              directory and community listings are reviewed before they appear.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">SMS messaging program</h2>
            <p className="mt-2">
              SMS messaging program: By opting in to receive text messages from
              Keep Waco Wagging, you agree to receive account-related and
              customer-care messages (for example: responses to your inquiries,
              scheduling, and follow-ups) at the phone number you provided.
              Message frequency may vary. Message and data rates may apply. Reply
              STOP at any time to unsubscribe; after you send STOP, we will
              confirm your opt-out and send no further messages. Reply HELP for
              help, or contact us at{" "}
              <a
                href={`mailto:${cityConfig.publicEmail}`}
                className="text-wag-sage underline-offset-2 hover:underline"
              >
                {cityConfig.publicEmail}
              </a>
              . Carriers are not liable for delayed or undelivered messages.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Intellectual property</h2>
            <p className="mt-2">
              The Keep Waco Wagging name, logo, written content, and original
              artwork are owned by {cityConfig.legalEntity} and may not be
              copied or reused without permission. Other names and marks belong
              to their respective owners.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Disclaimer</h2>
            <p className="mt-2">
              The site and its guides are provided as is for general
              information. We work to keep local details accurate, but we do not
              guarantee that every listing, hour, event, or recommendation is
              current. Confirm details with each business before you rely on
              them.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Changes to these terms</h2>
            <p className="mt-2">
              We may update these terms as the site grows. The date below
              reflects the latest revision. Related pages:{" "}
              <Link
                href="/privacy"
                className="text-wag-sage underline-offset-2 hover:underline"
              >
                Privacy policy
              </Link>{" "}
              and{" "}
              <Link
                href="/affiliate-disclosure"
                className="text-wag-sage underline-offset-2 hover:underline"
              >
                Affiliate &amp; sponsorship disclosure
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-bark">Contact</h2>
            <p className="mt-2">
              Questions about these terms? Email{" "}
              <a
                href={`mailto:${cityConfig.publicEmail}`}
                className="text-wag-sage underline-offset-2 hover:underline"
              >
                {cityConfig.publicEmail}
              </a>
              .
            </p>
            <p className="mt-3 text-xs text-label-muted">Last updated: December 27, 2026</p>
          </div>
        </div>
      </Section>
    </>
  );
}
