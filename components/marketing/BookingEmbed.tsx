import Script from "next/script";

function isCalendly(url: string) {
  return url.includes("calendly.com");
}

function isGoogleCalendar(url: string) {
  return url.includes("calendar.google.com") || url.includes("calendar.app.google");
}

function normalizeGoogleCalendarUrl(url: string) {
  if (!url.includes("calendar.app.google")) return url;
  if (url.includes("_imcp=")) return url;
  return url.includes("?") ? `${url}&_imcp=1` : `${url}?_imcp=1`;
}

export function BookingEmbed({ url }: { url?: string }) {
  if (!url) {
    return (
      <div className="rounded-2xl border hairline bg-[var(--surface)] p-6">
        <p className="text-sm text-neutral-700">
          Set <span className="font-[var(--font-mono)]">NEXT_PUBLIC_BOOKING_URL</span> to enable
          booking.
        </p>
      </div>
    );
  }

  if (isCalendly(url)) {
    return (
      <div className="overflow-hidden rounded-3xl border hairline bg-[var(--surface)] shadow-[var(--shadow)]">
        <div
          className="calendly-inline-widget h-[min(74svh,52rem)] min-w-[20rem]"
          data-url={url}
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
      </div>
    );
  }

  if (isGoogleCalendar(url)) {
    const embedUrl = normalizeGoogleCalendarUrl(url);
    return (
      <div className="overflow-hidden rounded-3xl border hairline bg-[var(--surface)] shadow-[var(--shadow)]">
        <iframe
          className="h-[min(82svh,56rem)] w-full lg:h-[60rem]"
          src={embedUrl}
          title="Booking"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="border-t hairline bg-[var(--surface)] px-5 py-3 text-xs text-neutral-700">
          <a
            className="caps underline decoration-black/20 hover:decoration-black/50"
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            Open booking page
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border hairline bg-[var(--surface)] p-6 shadow-[var(--shadow)]">
      <p className="text-sm text-neutral-800">Open booking link:</p>
      <a className="mt-2 block break-all text-sm underline decoration-black/20 hover:decoration-black/50" href={url}>
        {url}
      </a>
    </div>
  );
}
