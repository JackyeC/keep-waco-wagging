import Image from "next/image";
import Link from "next/link";
import {
  holidayCare,
  holidayRealPhotos,
  holidayScheduleLead,
  holidayStatusLabel,
  holidayWindows,
  getHolidayStatus,
  photoPlaceholders,
  type HolidayWindow,
} from "@/data/holidaySchedule";
import { cn } from "@/lib/utils";

type HolidayScheduleProps = {
  id?: string;
  variant?: "full" | "compact";
  className?: string;
};

const holidayPhotoPlaceholders = photoPlaceholders.filter(
  (placeholder) => placeholder.page === "Holiday calendar",
);

function statusClass(status: ReturnType<typeof getHolidayStatus>, booked?: boolean) {
  if (status === "done") return "border-border text-label-muted";
  if (booked) return "border-wag-sage/40 bg-sage-100 text-sage-ink";
  if (status === "now") return "border-rose/40 bg-rose/10 text-rose-deep";
  return "border-wag-sage/30 text-sage-ink";
}

function HolidayCard({ window }: { window: HolidayWindow }) {
  const status = getHolidayStatus(window);
  const label = holidayStatusLabel(window);
  const done = status === "done";

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-[20px] border bg-soft-cream",
        done ? "border-border opacity-80" : "border-border",
        window.booked && !done && "border-wag-sage/40",
      )}
    >
      {window.artwork ? (
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={window.artwork.src}
            alt={window.artwork.alt}
            fill
            sizes="(max-width: 768px) 100vw, 360px"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/9] items-center justify-center bg-sage-100">
          <p className="font-script text-[2.4rem] text-sage-ink">Wrapped</p>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p
          className={cn(
            "w-fit rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase",
            statusClass(status, window.booked),
          )}
        >
          {label}
        </p>
        <h3 className="mt-3 font-display text-[1.45rem] font-semibold text-serif-ink">
          {window.name}
        </h3>
        <p className="mt-1 text-[13px] font-medium text-label-muted">{window.dateLabel}</p>
        <p className="body-light mt-3 flex-1 text-[14px]">{window.summary}</p>
        {window.booked ? (
          <Link
            href="/camp-waco#calendar"
            className="mt-4 text-[13.5px] font-medium text-sage-ink underline"
          >
            See camp days
          </Link>
        ) : null}
      </div>
    </article>
  );
}

function PhotoPlaceholderCard({
  slot,
  need,
}: {
  slot: string;
  need: string;
}) {
  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-[16px] border-2 border-dashed border-rose/50 bg-cream px-4 text-center">
      <p className="text-[10px] font-semibold tracking-[0.16em] text-rose-deep uppercase">
        Placeholder
      </p>
      <p className="mt-2 font-display text-[1.15rem] font-semibold text-serif-ink">{slot}</p>
      <p className="mt-2 text-[12.5px] leading-relaxed text-label-muted">{need}</p>
    </div>
  );
}

export function HolidaySchedule({
  id = "holidays",
  variant = "full",
  className,
}: HolidayScheduleProps) {
  const compact = variant === "compact";

  return (
    <section id={id} className={cn("scroll-mt-28", className)}>
      <div className={compact ? "text-center" : undefined}>
        <p className="eyebrow tracking-[0.22em]">Camp Waco · Holiday boarding 2026</p>
        <h2 className={cn("heading mt-1.5", compact ? "text-[32px]" : "text-[clamp(1.9rem,3.4vw,2.6rem)]")}>
          Holiday nights at{" "}
          <span className="font-script font-normal text-rose">our Waco home</span>
        </h2>
        <p className="dek mx-auto mt-3 max-w-2xl text-[15px]">
          {holidayScheduleLead} Direct boarding is {holidayCare.directNightly}.
          Holiday nights add {holidayCare.holidayNightAddOn}.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {holidayWindows.map((window) => (
          <HolidayCard key={window.id} window={window} />
        ))}
      </div>

      <div className="mt-6 rounded-[22px] border border-border bg-soft-cream px-6 py-6">
        <p className="font-display text-[1.2rem] font-semibold text-serif-ink">
          Weekday daycare runs {holidayCare.daycareHours}, starting at{" "}
          {holidayCare.daycareRate}
        </p>
        <p className="body-light mt-2 max-w-3xl text-[14.5px]">
          {holidayCare.meetAndGreet} {holidayCare.existingClients} Call{" "}
          <a href={holidayCare.phoneHref} className="font-medium text-sage-ink underline">
            {holidayCare.phoneDisplay}
          </a>{" "}
          or write{" "}
          <a
            href={`mailto:${holidayCare.email}`}
            className="font-medium text-sage-ink underline"
          >
            {holidayCare.email}
          </a>
          . {holidayCare.newCustomers}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={holidayCare.phoneHref}
            className="btn-pill btn-rose-outline px-6 py-3"
          >
            Existing clients, book directly
          </a>
          <a
            href={holidayCare.roverUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-sage px-6 py-3"
          >
            New customers, book on Rover
          </a>
          <Link href="/camp-waco#calendar" className="btn-pill btn-sage px-6 py-3">
            See camp days
          </Link>
          {compact ? (
            <Link href="/camp-waco#holidays" className="btn-pill btn-rose-outline px-6 py-3">
              Full holiday calendar
            </Link>
          ) : (
            <Link href="/stay-report" className="btn-pill btn-rose-outline px-6 py-3">
              Go-home scrapbook
            </Link>
          )}
        </div>
      </div>

      {!compact && (
        <>
          <div className="mt-10">
            <p className="eyebrow tracking-[0.22em]">Real dogs, already in the library</p>
            <h3 className="heading mt-1.5 text-[clamp(1.5rem,2.5vw,2rem)]">
              From walks, camp, and Yappy Hour
            </h3>
            <p className="dek mt-2 max-w-2xl text-[14.5px]">
              These are real photos already on the site. None of them are labeled
              with a dog&apos;s name.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {holidayRealPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-[16px] border border-border bg-soft-cream"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 240px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-3 py-2.5 text-[12px] leading-snug text-label-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {holidayPhotoPlaceholders.length > 0 ? (
            <div className="mt-10">
              <p className="eyebrow tracking-[0.22em]">Waiting on real photos</p>
              <h3 className="heading mt-1.5 text-[clamp(1.5rem,2.5vw,2rem)]">
                Holiday client photos still needed
              </h3>
              <p className="dek mt-2 max-w-2xl text-[14.5px]">
                These boxes stay empty until a real photo from the DOGS album is
                ready. They are not stand-in dogs.
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {holidayPhotoPlaceholders.map((placeholder) => (
                  <PhotoPlaceholderCard
                    key={placeholder.id}
                    slot={placeholder.slot}
                    need={placeholder.need}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
