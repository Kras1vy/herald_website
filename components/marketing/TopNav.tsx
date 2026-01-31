import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/cn";

import { Container } from "../ui/Container";

const items = [
  { href: "/#credit", label: "Credit" },
  { href: "/#documents", label: "Documents" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#security", label: "Security" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#reporting", label: "Reporting" },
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
      <Container className="h-auto lg:h-16">
        <div className="flex flex-col h-full lg:flex-row items-start lg:items-center py-4 lg:py-0 gap-4 lg:gap-0">
          {/* Left: brand + nav */}
          <div className="flex min-w-0 items-center gap-4 sm:gap-6 w-full lg:w-auto">
            <Link className="caps shrink-0 text-xs font-[var(--font-mono)] tracking-[0.28em]" href="/">
              Herald
            </Link>

            <nav aria-label="Primary" className="hidden min-w-0 lg:block lg:ml-4 xl:ml-8">
              <ol className="flex items-center gap-3 text-[0.7rem] text-[color:var(--muted)] xl:gap-4">
                {items.map((item, idx) => (
                  <li key={item.href} className="flex items-center gap-3 xl:gap-4">
                    {idx === 0 ? null : (
                      <span
                        aria-hidden="true"
                        className="text-[color:color-mix(in_oklab,var(--ink)_22%,transparent)]"
                      >
                        •
                      </span>
                    )}
                    <Link className="caps transition-colors duration-200 hover:text-[color:var(--ink)]" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2 sm:gap-3 lg:ml-auto lg:mr-14 xl:mr-20">
            <Link
              className="caps text-xs text-[color:var(--muted)] transition-colors duration-200 hover:text-[color:var(--ink)]"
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


    </header>
  );
}
