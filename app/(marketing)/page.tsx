import { ContactInlineActions } from "@/components/marketing/ContactInlineActions";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StarField } from "@/components/marketing/StarField";
import { AnimatedCard } from "@/components/marketing/AnimatedCard";

export default function HomePage() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "sales@heraldlabs.ca";

  return (
    <>
      <section className="border-b hairline relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
          <StarField />
        </div>
        <Container className="relative z-10 py-16 sm:py-24">
          <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,1fr)_min(30rem,40%)] lg:items-start lg:gap-12">
            <div className="grid min-w-0 gap-5">
              <div className="label text-[0.65rem] text-neutral-600">
                Corporate Credit Monitoring
              </div>
              <h1 className="text-balance text-3xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
                Corporate credit workflows, end to end.
              </h1>
              <p className="max-w-prose text-pretty text-base text-neutral-700 sm:text-lg">
                Herald helps teams analyze credit agreements and financial reports with AI, track
                counterparties and accounts, manage payment schedules and events, and report risk at
                portfolio and bank level.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href={bookingUrl ?? "#contact"} size="lg">
                  Book a call
                </ButtonLink>
                <ButtonLink href="/materials" size="lg" variant="ghost">
                  View materials
                </ButtonLink>
              </div>
              <div className="mt-10 max-w-full overflow-hidden rounded-3xl border hairline bg-[var(--surface)] px-6 py-4">
                <div className="label text-[0.6rem] text-neutral-600">Platform</div>
                <div className="mt-2 min-w-0 overflow-x-auto text-xs text-neutral-700 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {[
                    "AI document extraction",
                    "Payment schedules",
                    "Portfolio analytics",
                    "Bank-level reports",
                  ].map((t, idx) => (
                    <span key={t} className="inline-flex items-center gap-4">
                      {idx === 0 ? null : (
                        <span aria-hidden="true" className="text-neutral-300">
                          •
                        </span>
                      )}
                      <span className="caps font-[var(--font-mono)]">{t}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="group self-start rounded-3xl border hairline bg-[var(--surface)] p-6 shadow-[var(--shadow)] transition-colors duration-300 ease-spring hover:bg-[var(--hover-card)] sm:p-8">
              <div className="grid gap-6">
                <div className="label text-[0.65rem] text-neutral-600">Core capabilities</div>
                <ul className="grid gap-4 text-[0.95rem] leading-relaxed text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  <li className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50"
                      aria-hidden="true"
                    />
                    <span>AI analysis: credit agreements + financial reports.</span>
                  </li>
                  <li className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50"
                      aria-hidden="true"
                    />
                    <span>Counterparty + bank account tracking with structured records.</span>
                  </li>
                  <li className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50"
                      aria-hidden="true"
                    />
                    <span>
                      Payment schedules + calendar events (payments, meetings, reminders).
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/50"
                      aria-hidden="true"
                    />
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
        <div className="flex flex-col lg:flex-row gap-6 relative">

          {/* Left Featured Card - Stable (No Lift) */}
          <AnimatedCard animation="slide-left" className="group lg:w-1/3 rounded-3xl border-l-4 border-l-[#f87171] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-colors duration-500 ease-spring hover:bg-[var(--hover-card)] flex flex-col justify-between z-10 relative">
            <div>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Companies & facilities
                </h3>
                <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                  01
                </span>
              </div>
              <p className="mt-4 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                Structured profiles for corporate borrowers and their credit facilities. Create a strong vertical anchor with comprehensive borrower data.
              </p>
            </div>
            <p className="mt-6 text-sm text-neutral-600 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
              Perfect for highlighting primary borrower information while supporting details live on the right.
            </p>
          </AnimatedCard>

          {/* Right Stacked Cards - 2/3 width */}
          <div className="lg:w-2/3 flex flex-col gap-6 z-10 relative">
            {/* Top Right Card */}
            <AnimatedCard animation="slide-right" delay={200} className="group flex-1 rounded-3xl border-l-4 border-l-[#f87171] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                    Bank accounts
                  </h3>
                  <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                    Track banking relationships and account-level records. Top card on the right side, taking up half the vertical space.
                  </p>
                </div>
                <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                  02
                </span>
              </div>
            </AnimatedCard>

            {/* Bottom Right Card */}
            <AnimatedCard animation="slide-right" delay={400} className="group flex-1 rounded-3xl border-l-4 border-l-[#f87171] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                    Monitoring
                  </h3>
                  <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                    Watchlists and risk signals to surface what changed. Bottom card mirroring the top card's dimensions, completing the balanced layout.
                  </p>
                </div>
                <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                  03
                </span>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </Section>

      <Section
        id="documents"
        label="Documents"
        title="AI that turns documents into structured data."
      >
        <div className="flex flex-col gap-8">
          {/* First Feature - Content Left, Visual Right */}
          <div className="flex flex-col-reverse lg:flex-row items-center gap-6 lg:gap-10">
            <div className="group flex-1 rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)]">
              <div className="label text-[0.65rem] text-neutral-600">Credit agreements</div>
              <p className="mt-4 text-sm text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                Extract definitions, events of default, and covenants — structured for monitoring and
                reporting.
              </p>
            </div>
            <div className="shrink-0 flex items-center justify-center w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br shadow-lg border hairline hover:shadow-xl hover:scale-[1.02] flex flex-col justify-between bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:shadow-xl min-h-[147px]">
              {/* Handshake Icon */}
              <svg className="w-14 h-14 lg:w-16 lg:h-16 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3.15m3.15-3.15v-1.5a1.575 1.575 0 013.15 0v1.5m-3.15 0l-.075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 013.15 0V15M6.9 7.575a1.575 1.575 0 10-3.15 0v8.175a6.75 6.75 0 006.75 6.75h2.018a5.25 5.25 0 003.712-1.538l1.732-1.732a5.25 5.25 0 001.538-3.712l.003-2.024a.668.668 0 01.198-.471 1.575 1.575 0 10-2.228-2.228 3.818 3.818 0 00-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0116.35 15m.002 0h-.002" />
              </svg>
            </div>
          </div>

          {/* Second Feature - Visual Left, Content Right */}
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
            <div className="shrink-0 flex items-center justify-center w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br shadow-lg border hairline hover:shadow-xl hover:scale-[1.02] flex flex-col justify-between bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:shadow-xl min-h-[147px]">
              {/* Documents Icon */}
              <svg className="w-14 h-14 lg:w-16 lg:h-16 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <div className="group flex-1 rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)]">
              <div className="label text-[0.65rem] text-neutral-600">Financial reports</div>
              <p className="mt-4 text-sm text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                Ingest financial reports and standardize metrics for monitoring and reporting.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="schedule" label="Calendar" title="Credit lifecycle calendar.">
        <div className="flex flex-col gap-6">
          {/* Card 01 - Left aligned, 60% width on desktop */}
          <div className="group w-full lg:w-[60%] rounded-3xl border-l-4 border-l-[#6366f1] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Payments
                </h3>
                <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Track instalments and due dates. Never miss a payment deadline with automated reminders tied to each borrower.
                </p>
              </div>
              <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                01
              </span>
            </div>
          </div>

          {/* Card 02 - Right aligned, 70% width on desktop, offset upward */}
          <div className="group w-full lg:w-[70%] lg:ml-auto lg:-mt-4 rounded-3xl border-l-4 border-l-[#6366f1] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Meetings
                </h3>
                <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Schedule reviews and check-ins. Keep your team aligned with borrower meetings and internal syncs in one calendar.
                </p>
              </div>
              <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                02
              </span>
            </div>
          </div>

          {/* Card 03 - Left aligned, 65% width on desktop, offset */}
          <div className="group w-full lg:w-[65%] lg:-mt-2 rounded-3xl border-l-4 border-l-[#6366f1] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Deadlines
                </h3>
                <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Monitor covenants and reporting deadlines. Stay ahead of compliance requirements with clear visibility into upcoming obligations.
                </p>
              </div>
              <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                03
              </span>
            </div>
          </div>
        </div>
      </Section>

      <Section id="security" label="Security" title="Security pack for procurement.">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Hero Card - 1/3 width with gradient background */}
          <div className="group lg:w-1/3 rounded-3xl bg-gradient-to-br p-8 shadow-lg transition-all duration-500 ease-spring border hairline hover:shadow-xl hover:scale-[1.02] flex flex-col justify-between min-h-[320px] bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl min-h-[147px]">
            <div>
              <h3 className="text-2xl font-bold text-white leading-tight">
                Security
              </h3>
              <h3 className="text-2xl font-bold text-white leading-tight mt-2">
                First
              </h3>
            </div>
            <div className="mt-6">
              <p className="text-sm text-white/90 leading-relaxed">
                This large hero section dominates the left side, establishing hierarchy. Supporting cards complement without competing.
              </p>
              <ul className="mt-4 grid gap-1.5 text-sm text-white/80">
                <li>• Role-based access controls</li>
                <li>• Encryption in transit (TLS)</li>
                <li>• Audit logs for all actions</li>
                <li>• Data retention controls</li>
              </ul>
            </div>
          </div>

          {/* Right Stacked Cards - 2/3 width, matching left card height */}
          <div className="lg:w-2/3 flex flex-col gap-6">
            {/* Top Right Card - What to expect */}
            <div className="group flex-1 rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl min-h-[147px]">
              <div className="label text-[0.65rem] text-neutral-600">What to expect</div>
              <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                Smaller card providing secondary information. Deployment and data-handling details shared during evaluation.
              </p>
            </div>

            {/* Bottom Right Card - Vendor review */}
            <div className="group flex-1 rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:translate-y-[-4px] hover:shadow-xl min-h-[147px]">
              <div className="label text-[0.65rem] text-neutral-600">Vendor review</div>
              <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                Another supporting element that balances the composition. We provide a short security summary and can respond to standard vendor questionnaires.
              </p>
              <div className="mt-4 text-xs text-neutral-700">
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
        </div>
      </Section>

      <Section
        id="portfolio"
        label="Portfolio"
        title="Aggregate views across companies and credits."
      >
        <div className="flex flex-col gap-6 portfolio-card-group">
          {/* Card 01 - Left 60% with Rotation */}
          <AnimatedCard animation="rotate-left" className="portfolio-card group w-full lg:w-[60%] rounded-3xl border-l-4 border-l-[#10b981] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] hover:shadow-2xl hover:z-10 relative">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Portfolio Analytics
                </h3>
                <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Portfolio-level analytics to understand exposures, concentration, and what changed since the last review.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-xs text-neutral-700">
                  {["Exposures", "Concentration", "Watchlist"].map((k) => (
                    <div key={k} className="rounded-2xl border hairline bg-[var(--bg)] px-4 py-3">
                      <div className="caps font-[var(--font-mono)]">{k}</div>
                    </div>
                  ))}
                </div>
              </div>
              <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                01
              </span>
            </div>
          </AnimatedCard>

          {/* Card 02 - Right 70% with Rotation and Offset */}
          <AnimatedCard animation="rotate-right" className="portfolio-card group w-full lg:w-[70%] lg:ml-auto lg:-mt-12 rounded-3xl border-l-4 border-l-[#10b981] border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] hover:shadow-2xl hover:z-10 relative">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  From detail to summary
                </h3>
                <p className="mt-3 text-sm text-neutral-700 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                  Drill down from bank-level aggregates to a single company, facility, document, or event.
                </p>
              </div>
              <span className="text-[3rem] font-bold leading-none text-neutral-200/80 transition-colors duration-300 group-hover:text-neutral-300">
                02
              </span>
            </div>
          </AnimatedCard>
        </div>
      </Section>

      <Section
        id="reporting"
        label="Reporting"
        title="Bank-level reports, ready for committees."
        action={
          <ButtonLink href="/materials" variant="ghost">
            Browse marketing materials
          </ButtonLink>
        }
      >
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="group flex-1 rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:lg:grow-[1.5]">
            <div className="label text-[0.65rem] text-neutral-600">Portfolio reporting</div>
            <p className="mt-4 text-sm text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
              Generate bank-level reports and consistent narratives for committees: what changed,
              why, and what to do next.
            </p>
          </div>
          <div className="group flex-1 rounded-3xl border hairline bg-[var(--surface)] p-7 shadow-[var(--shadow)] transition-all duration-500 ease-spring hover:bg-[var(--hover-card)] hover:lg:grow-[1.5]">
            <div className="label text-[0.65rem] text-neutral-600">Operational views</div>
            <p className="mt-4 text-sm text-neutral-800 transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
              Support day-to-day work with consistent data structures derived from agreements,
              reports, and events.
            </p>
          </div>
        </div>
      </Section>

      <section className="scroll-mt-24 border-t hairline" id="contact">
        <Container className="py-14 sm:py-20">
          <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-12">
            <div className="grid gap-6">
              <div className="label text-[0.65rem] text-neutral-600">Contact</div>
              <h2 className="text-balance text-2xl font-semibold sm:text-3xl">Talk to us.</h2>
              <p className="max-w-prose text-sm text-neutral-700 sm:text-base">
                Email works best for procurement. We’ll share an overview deck, a security summary,
                and a short agenda aligned to your underwriting and portfolio cadence.
              </p>

              <div className="caps text-xs text-neutral-600">
                Response time
                <span className="px-2 text-neutral-300">•</span>1 business day
                <span className="px-2 text-neutral-300">•</span>Toronto (ET)
              </div>

              <div className="pt-1">
                <ContactInlineActions contactEmail={contactEmail} bookingUrl={bookingUrl} />
              </div>
            </div>

            <div className="group rounded-3xl border hairline bg-[var(--surface)] px-8 pb-7 pt-7 shadow-[var(--shadow)] transition-colors duration-300 ease-spring hover:bg-[var(--hover-card)] lg:mt-12">
              <div className="label text-[0.65rem] text-[color:var(--muted)]">Availability</div>
              <p className="mt-3 text-[0.95rem] leading-snug text-[color:color-mix(in_oklab,var(--ink)_72%,transparent)] transition-colors duration-300 group-hover:text-[var(--ink-hover)]">
                Secure scheduling via Google Calendar. Choose a slot — we’ll send an invite and a
                short agenda.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {bookingUrl ? (
                  <a
                    className="inline-flex h-12 items-center justify-center rounded-full border border-transparent bg-[var(--ink)] px-8 text-[0.95rem] leading-none text-[var(--bg)] shadow-[0_10px_30px_color-mix(in_oklab,var(--ink)_18%,transparent)]"
                    href={bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open calendar
                  </a>
                ) : (
                  <div className="caps text-xs text-[color:var(--muted)]">
                    Set <span className="font-[var(--font-mono)]">NEXT_PUBLIC_BOOKING_URL</span>
                  </div>
                )}
                <a
                  className="caps text-xs text-[color:color-mix(in_oklab,var(--ink)_72%,transparent)] underline decoration-[color-mix(in_oklab,var(--ink)_25%,transparent)] hover:decoration-[color-mix(in_oklab,var(--ink)_55%,transparent)]"
                  href="/book"
                >
                  View embedded calendar
                </a>
              </div>
            </div>
          </header>
        </Container>
      </section>
    </>
  );
}
