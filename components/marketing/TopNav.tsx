import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/cn";

import { Container } from "../ui/Container";

const items = [
  { href: "/#credit", label: "Credit" },
  { href: "/#documents", label: "Documents" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#reporting", label: "Reporting" },
  { href: "/#security", label: "Security" },
];

const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

export function TopNav({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 border-b hairline bg-[var(--bg)]/85 backdrop-blur",
        "relative",
        className,
      )}
    >
      <Container className="h-16">
        <div className="flex h-full items-center">
          {/* Left: brand + nav */}
          <div className="flex items-center gap-6">
            <Link className="caps text-xs font-[var(--font-mono)] tracking-[0.28em]" href="/">
              Herald
            </Link>

            <nav aria-label="Primary" className="hidden lg:block lg:ml-10">
              <ol className="flex items-center gap-5 text-[0.7rem] text-[color:var(--muted)]">
                {items.map((item, idx) => (
                  <li key={item.href} className="flex items-center gap-5">
                    {idx === 0 ? null : (
                      <span
                        aria-hidden="true"
                        className="text-[color:color-mix(in_oklab,var(--ink)_22%,transparent)]"
                      >
                        •
                      </span>
                    )}
                    <Link className="caps hover:text-[color:var(--ink)]" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          {/* Right: actions */}
          <div className="ml-auto mr-14 flex items-center gap-3 sm:mr-20">
            <Link
              className="caps text-xs text-[color:var(--muted)] hover:text-[color:var(--ink)]"
              href="/materials"
            >
              Materials
            </Link>
            <ButtonLink className="whitespace-nowrap" href={bookingUrl ?? "#contact"} size="md">
              Book a call
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* Theme toggle pinned inside the container gutter (aligned with cards) */}
      <div className="pointer-events-none absolute right-18 top-1/2 hidden -translate-y-1/2 lg:block sm:right-26">
        <div className="pointer-events-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
