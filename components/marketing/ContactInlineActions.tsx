"use client";

import { useEffect, useId, useRef, useState } from "react";

import { ContactForm } from "@/components/marketing/ContactForm";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function ContactInlineActions({
  contactEmail,
  bookingUrl,
}: {
  contactEmail: string;
  bookingUrl?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<string>("0px");

  // Smooth open/close by animating measured height, then switching to 'auto' after opening.
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    if (open) {
      const next = `${el.scrollHeight}px`;
      setHeight(next);
      return;
    }

    // Closing: if we were at 'auto', lock to current px first, then animate to 0.
    const locked = `${el.scrollHeight}px`;
    setHeight(locked);
    const raf = requestAnimationFrame(() => setHeight("0px"));
    return () => cancelAnimationFrame(raf);
  }, [open]);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          size="lg"
          variant={open ? "primary" : "ghost"}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          Email
        </Button>
        {bookingUrl ? (
          <a
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border px-7 text-[0.95rem] transition will-change-transform hairline bg-transparent text-[var(--ink)] hover:bg-[color-mix(in_oklab,var(--ink)_6%,transparent)]"
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
          >
            Book a call
          </a>
        ) : (
          <ButtonLink href="#contact" size="lg" variant="ghost">
            Book a call
          </ButtonLink>
        )}
        <ButtonLink href="/materials#overview-deck" size="lg" variant="ghost">
          Overview deck
        </ButtonLink>
      </div>

      <div
        id={panelId}
        className={cn(
          "overflow-hidden transition-[height,opacity] duration-300 ease-out motion-reduce:transition-none",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        style={{ height }}
        onTransitionEnd={(e) => {
          if (e.propertyName !== "height") return;
          if (open) setHeight("auto");
        }}
      >
        <div ref={innerRef} className="px-2 pb-2 pt-2">
          <ContactForm contactEmail={contactEmail} layout="wide" />
        </div>
      </div>
    </div>
  );
}
