import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TalkToUsInteractive } from "@/components/marketing/TalkToUsInteractive";

import AIDoc from "@/content/assets/AI_document.png";
import Counterparty from "@/content/assets/counterparty.png";
import Payment from "@/content/assets/payment.png";
import Portfolio from "@/content/assets/portfolio.png";

export default function HomePage() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

  return (
    <div className="bg-[#151310] text-[var(--ink)]">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-20 overflow-hidden">
        {/* Deep blue starry gradient background... */}
        <div className="absolute inset-0 z-0 bg-[#07132e] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1d4677] to-[#010915]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=2000')] opacity-30 mix-blend-overlay bg-cover bg-center"></div>
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#151310] to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
          <div className="rounded-[2.5rem] border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl p-10 sm:p-14 text-center">
            <h1 className="text-4xl sm:text-7xl text-white font-medium mb-4 tracking-tight">
              Corporate Credit{" "}
              <span className="font-[var(--font-serif)] italic font-normal text-white">
                Workflows
              </span>
            </h1>
            <div className="text-xl sm:text-2xl text-white/90 mb-6 tracking-wide">End-to-end</div>
            <p className="max-w-2xl mx-auto text-sm sm:text-[0.95rem] text-white/80 mb-10 leading-relaxed text-balance">
              Herald helps teams analyze credit agreements and financial reports with AI, track
              counterparties and accounts, manage payment schedules and events, and report risk at
              portfolio and bank level.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ButtonLink
                href={bookingUrl ?? "#contact"}
                size="lg"
                className="bg-white text-black font-medium border-transparent hover:bg-white/90"
              >
                Book A Call &rarr;
              </ButtonLink>
              <ButtonLink
                href="/materials"
                size="lg"
                className="bg-transparent border-white/40 text-white hover:bg-white/10"
              >
                View Materials
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Here's what Herald can do for you */}
      <section className="py-24 bg-[#151310] relative z-10">
        <Container>
          <div className="max-w-xl mb-16">
            <h2 className="text-3xl sm:text-5xl font-[var(--font-serif)] text-white font-normal leading-tight">
              Here's what Herald can do
              <br />
              for you
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "AI Document Extraction", img: AIDoc },
              { title: "Payment Schedules", img: Payment },
              { title: "Counterparty & Bank Account Tracking", img: Counterparty },
              { title: "Portfolio Analytics & Bank Level Reports", img: Portfolio },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl overflow-hidden shadow-2xl bg-white/5 border border-white/10"
              >
                <Image src={card.img} alt={card.title} className="w-full h-auto object-cover" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Security Pack for Procurement */}
      <section className="py-24 bg-[#151310]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl text-white font-medium tracking-tight">
              Security Pack for{" "}
              <span className="font-[var(--font-serif)] italic tracking-normal">Procurement</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 w-full">
            <div className="rounded-2xl bg-gradient-to-br from-[#1d4c9f] to-[#162f6b] p-10 shadow-lg text-white">
              <h3 className="text-xl font-semibold mb-8">What to Expect</h3>
              <ul className="space-y-4 text-[0.85rem] text-white/90 list-disc ml-4">
                <li className="pl-2">Role-based access and audit logs for critical actions.</li>
                <li className="pl-2">Encryption in transit (TLS) and secure storage practices.</li>
                <li className="pl-2">
                  Data retention and export controls aligned with governance.
                </li>
                <li className="pl-2">
                  Deployment and data-handling details shared during evaluation.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#2f8ad0] to-[#166099] p-10 shadow-lg text-white border border-[#4ea2e6]/30 border-dashed">
              <h3 className="text-xl font-semibold mb-8">Our Security Summary includes:</h3>
              <ul className="space-y-3 text-[0.85rem] text-white/90 list-disc ml-4 mb-12">
                <li className="pl-2">Data handling</li>
                <li className="pl-2">Access model</li>
                <li className="pl-2">Logging</li>
                <li className="pl-2">Sub-processors (if any)</li>
                <li className="pl-2">Incident response overview</li>
              </ul>

              <ButtonLink
                href="/contact"
                size="md"
                className="bg-white text-[#166099] rounded border-transparent text-xs font-semibold px-4 hover:bg-white inline-flex h-9 shadow-[var(--shadow)]"
              >
                Request a Summary &rarr;
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Bank level reports */}
      <section className="py-24 bg-[#151310]">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-[var(--font-serif)] text-white tracking-wide mb-4">
              Bank level reports ready for committees
            </h2>
            <p className="text-white/80 text-sm max-w-xl mx-auto">
              Generate bank-level reports and consistent narratives for committees:
              <br />
              <span className="font-semibold text-white">
                what changed, why, and what to do next.
              </span>
            </p>
          </div>

          <div className="w-full bg-gradient-to-b from-[#2a454d] to-[#1e343b] rounded-3xl p-1 shadow-2xl mb-10 overflow-hidden relative min-h-[350px]">
            {/* Chart Placeholder for consistency */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 300"
                className="w-full h-full text-white/30"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,250 Q100,200 200,220 T400,180 T600,100 T800,150 T1000,50 L1000,300 L0,300 Z"
                  fill="currentColor"
                />
                <path
                  d="M0,250 Q100,200 200,220 T400,180 T600,100 T800,150 T1000,50"
                  stroke="white"
                  strokeWidth="4"
                  fill="none"
                />
              </svg>
            </div>
            <div className="p-10 absolute inset-0">
              <div className="flex gap-20">
                <div>
                  <div className="text-[0.55rem] uppercase tracking-widest text-white/60 mb-2">
                    Total Returns
                  </div>
                  <div className="text-2xl font-bold text-white">$427,218</div>
                </div>
                <div>
                  <div className="text-[0.55rem] uppercase tracking-widest text-white/60 mb-2">
                    Credit Pool This Month
                  </div>
                  <div className="text-2xl font-bold text-white">$32,462</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 w-full">
            <div className="rounded-2xl bg-[#23211e] p-7 border hairline shadow-sm">
              <div className="text-[0.65rem] font-bold text-white mb-3">Operational Views</div>
              <p className="text-[0.8rem] text-[var(--muted)] leading-relaxed">
                Support day-to-day work with consistent data structures derived from agreements,
                reports, and events.
              </p>
            </div>
            <div className="rounded-2xl bg-[#23211e] p-7 border hairline shadow-sm">
              <div className="text-[0.65rem] font-bold text-white mb-3">
                Aggregate Views Across Companies and Credits
              </div>
              <p className="text-[0.8rem] text-[var(--muted)] leading-relaxed">
                Portfolio-level analytics to understand exposures, concentration, and what changed
                since the last review.
              </p>
            </div>
            <div className="rounded-2xl bg-[#23211e] p-7 border hairline shadow-sm">
              <div className="text-[0.65rem] font-bold text-white mb-3">From Detail to Summary</div>
              <p className="text-[0.8rem] text-[var(--muted)] leading-relaxed">
                Drill down from bank-level aggregates to a single company, facility, document, or
                event.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <TalkToUsInteractive bookingUrl={bookingUrl} />
    </div>
  );
}
