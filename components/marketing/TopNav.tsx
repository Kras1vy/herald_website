import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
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

export function TopNav({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 border-b hairline bg-[var(--bg)]/85 backdrop-blur",
        className,
      )}
    >
      <Container className="h-16">
        <div className="flex h-full items-center justify-between gap-6">
          <Link className="caps text-xs font-[var(--font-mono)] tracking-[0.28em]" href="/">
            Herald
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ol className="flex items-center gap-5 text-[0.7rem] text-neutral-700">
              {items.map((item, idx) => (
                <li key={item.href} className="flex items-center gap-5">
                  {idx === 0 ? null : (
                    <span aria-hidden="true" className="text-neutral-300">
                      •
                    </span>
                  )}
                  <Link className="caps hover:text-black" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex items-center gap-3">
            <Link className="caps text-xs text-neutral-600 hover:text-black" href="/materials">
              Materials
            </Link>
            <ButtonLink href="/#contact" size="md">
              Book a call
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}
