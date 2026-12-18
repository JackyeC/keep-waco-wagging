import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { servicePageMetadata } from "@/lib/metadata";
import { cityConfig, socialLinksConfig } from "@/lib/site";

export const metadata: Metadata = servicePageMetadata(
  "/contact",
  "Contact Keep Waco Wagging",
  "Contact Keep Waco Wagging about Platinum Scoops, pet care, dog-friendly directory listings, sponsorships, press, or community questions.",
);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const params = await searchParams;
  const interest =
    params.interest?.toLowerCase() === "daycare"
      ? "Daycare"
      : params.interest?.toLowerCase() === "boarding"
        ? "Boarding"
        : "";

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Reach out to Keep Waco Wagging"
        description="Questions about Platinum Scoops, pet care, the directory, sponsorships, or local dog community ideas? Send a note."
        tone="sky"
      />
      <Section tone="paper">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <ContactForm defaultInterest={interest} />
          <aside className="rounded-card bg-cream p-6 ring-1 ring-inset ring-clay/70">
            <h2 className="text-xl font-semibold">Direct contact</h2>
            <p className="mt-3 text-sm text-bark-soft">
              Platinum Scoops and Keep Waco Wagging are family-run in Waco.
            </p>
            <p className="mt-4 text-sm">
              <a className="font-semibold text-sage-700" href={`mailto:${cityConfig.publicEmail}`}>
                {cityConfig.publicEmail}
              </a>
            </p>
            <p className="mt-2 text-sm">
              <a className="font-semibold text-sage-700" href={cityConfig.sponsor.phoneHref}>
                {cityConfig.sponsor.phoneDisplay} ({cityConfig.sponsor.phoneNumeric})
              </a>
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {socialLinksConfig.links
                .filter(
                  (link) =>
                    link.href &&
                    (link.id === "instagram" ||
                      link.id === "facebook" ||
                      link.id === "youtube"),
                )
                .map((link) => (
                  <li key={link.id}>
                    <a
                      className="font-semibold text-sage-700"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
