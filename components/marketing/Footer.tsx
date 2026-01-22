import Link from "next/link";

import { Container } from "@/components/ui/Container";

export function Footer({ email }: { email?: string }) {
  const contactEmail = email ?? "sales@heraldlabs.ca";

  return (
    <footer className="border-t hairline">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.6fr_0.6fr] lg:items-start">
          <div className="grid gap-4 lg:pr-6">
            <div className="caps text-xs font-[var(--font-mono)] text-neutral-700">Herald</div>
            <p className="max-w-prose text-sm text-neutral-700">
              Corporate credit monitoring software for underwriting, portfolio operations, and risk
              reporting.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-neutral-700">
              <a
                className="caps underline decoration-black/20 hover:decoration-black/50"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
              <span className="text-neutral-300">•</span>
              <a
                className="caps underline decoration-black/20 hover:decoration-black/50"
                href="/#contact"
              >
                Book a call
              </a>
              <span className="text-neutral-300">•</span>
              <Link
                className="caps underline decoration-black/20 hover:decoration-black/50"
                href="/materials"
              >
                Materials
              </Link>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="label text-[0.65rem] text-neutral-600">Region</div>
            <div className="text-xs text-neutral-700">
              <div className="caps font-[var(--font-mono)]">North America</div>
              <div className="mt-1">Remote-first • Canada</div>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="label text-[0.65rem] text-neutral-600">Legal</div>
            <div className="grid gap-2 text-xs text-neutral-700">
              <Link className="caps hover:text-black" href="/privacy">
                Privacy
              </Link>
              <Link className="caps hover:text-black" href="/terms">
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t hairline pt-6 text-[0.7rem] text-neutral-600">
          <span className="caps font-[var(--font-mono)]">HERALD</span>
          <span className="px-2 text-neutral-300">•</span>
          <span>Built for regulated teams.</span>
        </div>
      </Container>
    </footer>
  );
}
