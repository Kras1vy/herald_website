"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export function TalkToUsInteractive({ bookingUrl }: { bookingUrl?: string }) {
  const [view, setView] = useState<"default" | "email">("default");

  return (
    <section className="relative py-32 overflow-hidden bg-[#151310]" id="contact">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=2000')] opacity-40 bg-cover bg-center mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#151310] via-transparent to-[#151310] opacity-80"></div>
      </div>

      <Container className="relative z-10 text-center">
        <h2 className="text-5xl text-white font-[var(--font-serif)] mb-6">Talk to us</h2>
        <p className="max-w-lg mx-auto text-[0.85rem] text-white/80 mb-12">
          We'll share an overview deck, a security summary, and a short agenda aligned to your
          underwriting and portfolio cadence.
        </p>

        {view === "default" && (
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-8 text-left h-full flex flex-col items-start">
              <h3 className="text-lg text-white font-medium mb-3">Send us a message</h3>
              <p className="text-[0.85rem] text-white/70 mb-8">
                Tell us any questions you have, or request to see our marketing materials.
              </p>
              <button
                type="button"
                onClick={() => setView("email")}
                className="inline-flex items-center justify-center gap-2 rounded-full px-5 h-10 text-sm transition will-change-transform bg-white text-[var(--bg)] font-semibold border-transparent hover:bg-white/90 mt-auto shadow-[var(--shadow)] focus-visible:translate-y-0"
              >
                Email Us
              </button>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-8 text-left h-full flex flex-col items-start">
              <h3 className="text-lg text-white font-medium mb-3">Let's have a chat</h3>
              <p className="text-[0.85rem] text-white/70 mb-8">
                Choose a slot via Calendly and we'll send an invite and a short agenda.
              </p>
              <ButtonLink
                href={bookingUrl ?? "/book"}
                size="md"
                className="bg-white text-[var(--bg)] font-semibold border-transparent hover:bg-white/90 mt-auto shadow-[var(--shadow)]"
              >
                Book a Call
              </ButtonLink>
            </div>
          </div>
        )}

        {view === "email" && (
          <div className="max-w-3xl mx-auto text-left relative animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setView("default")}
              className="absolute -top-10 left-0 text-white/80 hover:text-white flex items-center text-sm transition-colors py-2 pr-4 pl-0 focus:outline-none"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="mr-1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Back
            </button>

            <form className="grid gap-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <label className="text-xs text-white font-medium">Name</label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-white/20 backdrop-blur-md border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/60 transition-colors"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-xs text-white font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="name@bank.com"
                    className="w-full bg-white/20 backdrop-blur-md border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/60 transition-colors"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-white font-medium">Organization</label>
                <input
                  type="text"
                  placeholder="Bank/Team Name"
                  className="w-full bg-white/20 backdrop-blur-md border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/60 transition-colors"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-white font-medium">Message</label>
                <textarea
                  rows={4}
                  placeholder="What are you evaluating? What data sources and reports matter?"
                  className="w-full bg-white/20 backdrop-blur-md border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/60 transition-colors resize-none"
                ></textarea>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-2">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm transition will-change-transform bg-white text-[var(--bg)] font-semibold border-transparent hover:bg-white/90 shadow-[var(--shadow)]"
                >
                  Send Message
                </button>
                <span className="text-white/80 text-sm">
                  or{" "}
                  <a
                    href="mailto:sales@heraldlabs.ca"
                    className="text-white font-medium hover:underline"
                  >
                    email manually
                  </a>
                </span>
              </div>
            </form>
          </div>
        )}
      </Container>
    </section>
  );
}
