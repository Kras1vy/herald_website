import type { Metadata } from "next";
import Link from "next/link";
import HeraldMark from "@/components/experience/HeraldMark";
import { BookingEmbed } from "@/components/marketing/BookingEmbed";
import { ContactForm } from "@/components/marketing/ContactForm";

export const metadata: Metadata = { title: "Meet Herald — Request a walkthrough" };
export default function BookPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "sales@heraldlabs.ca";
  // Opt in only after verifying the current scheduling URL. The legacy URL is inactive.
  const bookingUrl =
    process.env.NEXT_PUBLIC_BOOKING_ENABLED === "true"
      ? process.env.NEXT_PUBLIC_BOOKING_URL
      : undefined;
  const canSend =
    process.env.CONTACT_FORM_ENABLED === "true" &&
    Boolean(
      process.env.RESEND_API_KEY &&
        (process.env.CONTACT_TO_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    );
  return (
    <section className="booking-page section-shell">
      <div className="booking-intro">
        <Link href="/" className="button-text">
          ← Back to Herald
        </Link>
        <span className="section-caption">A focused conversation</span>
        <h1>
          Let’s bring your
          <br />
          workflow into focus.
        </h1>
        <p>
          Tell us what your team is working on. We’ll arrange a walkthrough around the credit or
          banking workflows that matter to you.
        </p>
        <ul>
          <li>
            <span>01</span>See the platform in action
          </li>
          <li>
            <span>02</span>Walk through your team’s needs
          </li>
          <li>
            <span>03</span>Discuss the next step together
          </li>
        </ul>
      </div>
      <div className="booking-contact">
        <span className="small-brand">
          <HeraldMark />
        </span>
        <h2>Meet Herald.</h2>
        <p>Bank or company, start here.</p>
        {canSend ? (
          <ContactForm contactEmail={contactEmail} />
        ) : (
          <>
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Herald walkthrough request")}&body=${encodeURIComponent("Hi Herald team,\n\nI’d like to arrange a walkthrough.\n\nOrganization: \nMy role: \nWhat we’d like to explore: \nPreferred times: \n\nThank you.")}`}
              className="button-primary"
            >
              Request a walkthrough <span aria-hidden="true">↗</span>
            </a>
            <div className="booking-email">
              <span>Or write to us directly</span>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
            <small>Opens your email app with a draft. You choose when to send.</small>
          </>
        )}
      </div>
      {bookingUrl ? (
        <div className="booking-calendar">
          <BookingEmbed url={bookingUrl} />
        </div>
      ) : null}
    </section>
  );
}
