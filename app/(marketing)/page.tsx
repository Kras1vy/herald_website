import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function HomePage() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "sales@heraldlabs.ca";

  return (
    <>
      <section className="border-b hairline">
        <Container className="py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_30rem] lg:items-start lg:gap-12">
            <div className="grid min-w-0 gap-5">
              <div className="label text-[0.65rem] text-neutral-600">Corporate Credit Monitoring</div>
              <h1 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-6xl">
                Corporate credit workflows, end to end.
              </h1>
              <p className="max-w-prose text-pretty text-base text-neutral-700 sm:text-lg">
                Herald helps teams analyze credit agreements and financial reports with AI, track
                counterparties and accounts, manage payment schedules and events, and report risk at
                portfolio and bank level.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href="#book" size="lg">
                  Book a call
                </ButtonLink>
                <ButtonLink href="/materials" size="lg" variant="ghost">
                  View materials
                </ButtonLink>
              </div>
              <div className="mt-10 max-w-full overflow-hidden rounded-3xl border hairline bg-[var(--surface)] px-6 py-4">
                <div className="label text-[0.6rem] text-neutral-600">Platform</div>
                <div className="mt-2 min-w-0 overflow-x-auto text-xs text-neutral-700 whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {["AI document extraction", "Payment schedules", "Portfolio analytics", "Bank-level reports"].map(
                    (t, idx) => (
                      <span key={t} className="inline-flex items-center gap-4">
                        {idx === 0 ? null : (
                          <span aria-hidden="true" className="text-neutral-300">
                            •
                          </span>
                        )}
                        <span className="caps font-[var(--font-mono)]">{t}</span>
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="self-start rounded-3xl border hairline bg-[var(--surface)] p-6 shadow-[var(--shadow)] sm:p-8">
              <div className="grid gap-6">
                <div className="label text-[0.65rem] text-neutral-600">Core capabilities</div>
                <ul className="grid gap-4 text-[0.95rem] leading-relaxed text-neutral-800">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50" aria-hidden="true" />
                    <span>AI analysis: credit agreements + financial reports.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50" aria-hidden="true" />
                    <span>Counterparty + bank account tracking with structured records.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50" aria-hidden="true" />
                    <span>Payment schedules + calendar events (payments, meetings, reminders).</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50" aria-hidden="true" />
                    <span>Portfolio analytics + bank-level reports.</span>
                  </li>
                </ul>
                <div className="grid gap-2 border-t hairline pt-6 text-xs text-neutral-600">
                  <div className="caps font-[var(--font-mono)]">Fit</div>
                  <div>Built for long-lived credit processes and risk reporting cadences.</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section id="credit" label="Credit" title="Track counterparties and credit accounts.">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              t: "Companies & facilities",
              d: "Structured profiles for corporate borrowers and their credit facilities.",
            },
            { t: "Bank accounts", d: "Track banking relationships and account-level records." },
            { t: "Monitoring", d: "Watchlists and risk signals to surface what changed." },
          ].map((card) => (
            <div
              key={card.t}
              className="rounded-3xl border hairline bg-[var(--surface)] p-6 shadow-[var(--shadow)]"
            >
              <div className="caps text-[0.7rem] font-[var(--font-mono)] text-neutral-600">
                {card.t}
              </div>
              <p className="mt-3 text-sm text-neutral-800">{card.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="documents" label="Documents" title="AI that turns documents into structured data.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <div className="label text-[0.65rem] text-neutral-600">Credit agreements</div>
            <p className="mt-4 text-sm text-neutral-800">
              Extract definitions, events of default, and covenants — structured for monitoring and reporting.
            </p>
          </div>
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <div className="label text-[0.65rem] text-neutral-600">Financial reports</div>
            <p className="mt-4 text-sm text-neutral-800">
              Ingest financial reports and standardize metrics for monitoring and reporting.
            </p>
          </div>
        </div>
      </Section>

      <Section id="schedule" label="Calendar" title="Credit lifecycle calendar.">
        <div className="rounded-3xl border hairline bg-[var(--surface)] shadow-[var(--shadow)]">
          <div className="border-b hairline px-7 py-5">
            <p className="text-sm text-neutral-700">
              All key dates in one place — tied to each borrower.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 lg:divide-x lg:divide-[color:var(--line)]">
            {[
              { n: "01", t: "Payments", s: "Instalments • due dates" },
              { n: "02", t: "Meetings", s: "Reviews • check-ins" },
              { n: "03", t: "Deadlines", s: "Covenants • reporting" },
            ].map((x) => (
              <div key={x.t} className="px-7 py-7 sm:py-9">
                <div className="flex items-baseline gap-3">
                  <span className="caps text-[0.7rem] font-[var(--font-mono)] text-neutral-500">
                    {x.n}
                  </span>
                  <span className="label text-[0.65rem] text-neutral-600">{x.t}</span>
                </div>
                <div className="mt-6 text-[2.4rem] font-semibold leading-none tracking-[-0.01em]">
                  {x.t}
                </div>
                <div className="mt-4 caps text-[0.7rem] font-[var(--font-mono)] text-neutral-500">
                  {x.s}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="security" label="Security" title="Security pack for procurement.">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <div className="label text-[0.65rem] text-neutral-600">What to expect</div>
            <ul className="mt-4 grid gap-2 text-sm text-neutral-800">
              <li>Role-based access and audit logs for critical actions.</li>
              <li>Encryption in transit (TLS) and secure storage practices.</li>
              <li>Data retention and export controls aligned with governance.</li>
              <li>Deployment and data-handling details shared during evaluation.</li>
            </ul>
          </div>
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <div className="label text-[0.65rem] text-neutral-600">Vendor review</div>
            <p className="mt-4 text-sm text-neutral-800">
              We provide a short security summary and can respond to standard vendor questionnaires.
            </p>
            <div className="mt-5 border-t hairline pt-5 text-xs text-neutral-700">
              <div className="caps font-[var(--font-mono)]">Includes</div>
              <div className="mt-2">
                Data handling • access model • logging • sub‑processors (if any) • incident response overview
              </div>
            </div>
            <div className="mt-6 text-xs text-neutral-700">
              <span className="caps font-[var(--font-mono)]">Request</span>
              <span className="px-2 text-neutral-300">•</span>
              <a
                className="caps underline decoration-black/20 hover:decoration-black/50"
                href={`mailto:${contactEmail}?subject=Security%20summary%20request`}
              >
                Security summary
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section id="portfolio" label="Portfolio" title="Aggregate views across companies and credits.">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <p className="text-sm text-neutral-800">
              Portfolio-level analytics to understand exposures, concentration, and what changed since the last review.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-xs text-neutral-700">
              {["Exposures", "Concentration", "Watchlist"].map((k) => (
                <div key={k} className="rounded-2xl border hairline bg-[var(--bg)] px-4 py-3">
                  <div className="caps font-[var(--font-mono)]">{k}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <div className="label text-[0.65rem] text-neutral-600">From detail to summary</div>
            <p className="mt-4 text-sm text-neutral-800">
              Drill down from bank-level aggregates to a single company, facility, document, or event.
            </p>
          </div>
        </div>
      </Section>

      <Section id="reporting" label="Reporting" title="Bank-level reports, ready for committees.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <div className="label text-[0.65rem] text-neutral-600">Portfolio reporting</div>
            <p className="mt-4 text-sm text-neutral-800">
              Generate bank-level reports and consistent narratives for committees: what changed, why, and what to do next.
            </p>
          </div>
          <div className="rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)]">
            <div className="label text-[0.65rem] text-neutral-600">Operational views</div>
            <p className="mt-4 text-sm text-neutral-800">
              Support day-to-day work with consistent data structures derived from agreements, reports, and events.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <ButtonLink href="/materials" variant="ghost">
            Browse marketing materials
          </ButtonLink>
        </div>
      </Section>

      <section className="scroll-mt-24 border-t hairline" id="book">
        <Container className="py-14 sm:py-20">
          <div className="grid gap-10">
            <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-12">
              <div className="grid gap-5">
                <div className="label text-[0.65rem] text-neutral-600">Booking</div>
                <h2 className="text-balance text-2xl font-semibold sm:text-3xl">Book a call.</h2>
                <p className="max-w-prose text-sm text-neutral-700">
                  Pick a time on the calendar and we’ll walk through your workflow and answer
                  procurement questions.
                </p>
                <div className="caps text-xs text-neutral-600">
                  Agenda
                  <span className="px-2 text-neutral-300">•</span>
                  Documents
                  <span className="px-2 text-neutral-300">•</span>
                  Schedule
                  <span className="px-2 text-neutral-300">•</span>
                  Portfolio
                  <span className="px-2 text-neutral-300">•</span>
                  Reporting
                </div>
              </div>

              <div className="rounded-3xl border hairline bg-[var(--surface)] p-8 shadow-[var(--shadow)]">
                <div className="label text-[0.65rem] text-neutral-600">Availability</div>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-neutral-700">
                  Secure scheduling via Google Calendar. Choose a slot — we’ll send an invite and a
                  short agenda.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {bookingUrl ? (
                    <a
                      className="inline-flex h-12 items-center justify-center rounded-full border border-transparent bg-black px-8 text-[0.95rem] text-[var(--bg)] shadow-[0_10px_30px_color-mix(in_oklab,var(--ink)_25%,transparent)]"
                      href={bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open calendar
                    </a>
                  ) : (
                    <div className="caps text-xs text-neutral-600">
                      Set <span className="font-[var(--font-mono)]">NEXT_PUBLIC_BOOKING_URL</span>
                    </div>
                  )}
                  <a
                    className="caps text-xs text-neutral-700 underline decoration-black/20 hover:decoration-black/50"
                    href="/book"
                  >
                    View embedded calendar
                  </a>
                </div>
              </div>
            </header>
          </div>
        </Container>
      </section>

      <section className="scroll-mt-24 border-t hairline" id="contact">
        <Container className="py-14 sm:py-20">
          <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-12">
            <div className="grid gap-6">
              <div className="label text-[0.65rem] text-neutral-600">Contact</div>
              <h2 className="text-balance text-2xl font-semibold sm:text-3xl">Talk to us.</h2>
              <p className="max-w-prose text-sm text-neutral-700 sm:text-base">
                Email works best for procurement. We’ll share an overview deck, a security summary, and a
                short agenda aligned to your underwriting and portfolio cadence.
              </p>

              <div className="caps text-xs text-neutral-600">
                Response time
                <span className="px-2 text-neutral-300">•</span>1 business day
                <span className="px-2 text-neutral-300">•</span>Toronto (ET)
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  className="inline-flex h-12 items-center justify-center rounded-full border border-transparent bg-black px-8 text-[0.95rem] text-[var(--bg)] shadow-[0_10px_30px_color-mix(in_oklab,var(--ink)_25%,transparent)]"
                  href={`mailto:${contactEmail}?subject=Herald%20discovery%20call`}
                >
                  Email
                </a>
                <ButtonLink href="#book" size="lg" variant="ghost">
                  Book a call
                </ButtonLink>
                <ButtonLink href="/materials#overview-deck" size="lg" variant="ghost">
                  Overview deck
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-3xl border hairline bg-[var(--surface)] shadow-[var(--shadow)]">
              <div className="border-b hairline px-7 py-5">
                <div className="label text-[0.65rem] text-neutral-600">Contact</div>
                <div className="mt-3 text-sm text-neutral-800">
                  <a
                    className="underline decoration-black/20 hover:decoration-black/50"
                    href={`mailto:${contactEmail}`}
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="grid divide-y hairline px-7 py-5 text-xs text-neutral-800">
                {[
                  { n: "01", t: "Deck", d: "High-level overview and positioning" },
                  { n: "02", t: "Security", d: "Summary + vendor questionnaire" },
                  { n: "03", t: "Call", d: "Workflow + procurement Q&A" },
                ].map((x) => (
                  <div key={x.n} className="grid grid-cols-[3.5rem_1fr] gap-4 py-4">
                    <div className="caps font-[var(--font-mono)] text-neutral-500">{x.n}</div>
                    <div>
                      <div className="caps text-[0.75rem] text-neutral-700">{x.t}</div>
                      <div className="mt-1 text-neutral-700">{x.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </header>
        </Container>
      </section>
    </>
  );
}
