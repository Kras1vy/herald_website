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
    <header className={cn("absolute w-full top-0 z-50 bg-transparent", className)}>
      <Container className="h-16">
        <div className="flex h-full items-center">
          {/* Left: brand + nav */}
          <div className="flex items-center gap-8 text-white/90 font-medium">
            <Link className="text-[0.95rem]" href="/">
              Herald
            </Link>

            <nav aria-label="Primary" className="hidden lg:block lg:ml-6">
              <ol className="flex items-center gap-8 text-[0.85rem]">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link className="hover:text-white transition" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          {/* Right: actions */}
          <div className="ml-auto flex items-center">
            <ButtonLink
              className="whitespace-nowrap bg-white text-black font-medium border-transparent hover:bg-white/90 shadow-md h-10 px-5 text-sm"
              href={bookingUrl ?? "#contact"}
              size="md"
            >
              Book A Call &rarr;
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
