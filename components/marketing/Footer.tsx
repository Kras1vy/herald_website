import Link from "next/link";

import { Container } from "@/components/ui/Container";

export function Footer({ email }: { email?: string }) {
  const contactEmail = email ?? "sales@heraldlabs.ca";

  return (
    <footer className="border-t hairline">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.6fr_0.6fr] lg:items-start">
          <div className="grid gap-4 lg:pr-6">
            <div className="caps text-xs font-[var(--font-mono)] text-[color:var(--muted)]">
              Herald
            </div>
            <p className="max-w-prose text-sm text-[color:var(--muted)]">
              Corporate credit monitoring software for underwriting, portfolio operations, and risk
              reporting.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[color:var(--muted)]">
              <a
                className="caps underline decoration-[color-mix(in_oklab,var(--ink)_25%,transparent)] hover:decoration-[color-mix(in_oklab,var(--ink)_55%,transparent)]"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
              <span className="text-[color:color-mix(in_oklab,var(--ink)_22%,transparent)]">•</span>
              <a
                className="caps underline decoration-[color-mix(in_oklab,var(--ink)_25%,transparent)] hover:decoration-[color-mix(in_oklab,var(--ink)_55%,transparent)]"
                href="/#contact"
              >
                Book a call
              </a>
              <span className="text-[color:color-mix(in_oklab,var(--ink)_22%,transparent)]">•</span>
              <Link
                className="caps underline decoration-[color-mix(in_oklab,var(--ink)_25%,transparent)] hover:decoration-[color-mix(in_oklab,var(--ink)_55%,transparent)]"
                href="/materials"
              >
                Materials
              </Link>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="label text-[0.65rem] text-[color:var(--muted)]">Region</div>
            <div className="text-xs text-[color:var(--muted)]">
              <div className="caps font-[var(--font-mono)]">North America</div>
              <div className="mt-1">Remote-first • Canada</div>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="label text-[0.65rem] text-[color:var(--muted)]">Legal</div>
            <div className="grid gap-2 text-xs text-[color:var(--muted)]">
              <Link className="caps hover:text-[color:var(--ink)]" href="/privacy">
                Privacy
              </Link>
              <Link className="caps hover:text-[color:var(--ink)]" href="/terms">
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t hairline pt-6 text-[0.7rem] text-[color:var(--muted)]">
          <span className="caps font-[var(--font-mono)]">HERALD</span>
          <span className="px-2 text-[color:color-mix(in_oklab,var(--ink)_22%,transparent)]">
            •
          </span>
          <span>Built for regulated teams.</span>
        </div>
      </Container>
    </footer>
  );
}
