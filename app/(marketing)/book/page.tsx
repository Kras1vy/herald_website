import Link from "next/link";

import { BookingEmbed } from "@/components/marketing/BookingEmbed";
import { Container } from "@/components/ui/Container";

export default function BookPage() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

  return (
    <div className="border-b hairline">
      <Container className="py-14 sm:py-20">
        <div className="grid gap-8">
          <div className="grid gap-4">
            <div className="label text-[0.65rem] text-neutral-600">Booking</div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl">
              Book a call.
            </h1>
            <p className="max-w-prose text-sm text-neutral-700 sm:text-base">
              Choose a time slot. You’ll receive a calendar invite and confirmation.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-700">
              <Link
                className="caps underline decoration-black/20 hover:decoration-black/50"
                href="/#contact"
              >
                Back to homepage
              </Link>
              {bookingUrl ? (
                <>
                  <span className="text-neutral-300">•</span>
                  <a
                    className="caps underline decoration-black/20 hover:decoration-black/50"
                    href={bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in new tab
                  </a>
                </>
              ) : null}
            </div>
          </div>

          <BookingEmbed url={bookingUrl} />
        </div>
      </Container>
    </div>
  );
}
