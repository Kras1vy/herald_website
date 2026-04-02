import { Container } from "@/components/ui/Container";

export function Footer({ email }: { email?: string }) {
  const contactEmail = email ?? "sales@heraldlabs.ca";

  return (
    <footer className="bg-[#151310] pt-20 pb-10 relative z-10 w-full">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-[0.8rem] text-white/70">
          <div>
            <div className="font-bold text-white mb-4 text-[0.85rem]">Herald Labs</div>
            <p className="max-w-xs leading-relaxed">
              Corporate credit monitoring software for underwriting, portfolio operations, and risk
              reporting.
            </p>
          </div>
          <div>
            <div className="font-bold text-white mb-4 text-[0.85rem]">Region</div>
            <p className="leading-relaxed">
              North America <br /> Remote First - Canada
            </p>
          </div>
          <div>
            <div className="font-bold text-white mb-4 text-[0.85rem]">Legal</div>
            <p className="leading-relaxed space-y-2">
              <a href="/privacy" className="block hover:text-white transition">
                Privacy
              </a>
              <a href="/terms" className="block hover:text-white transition">
                Terms
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-b border-white/10 py-6 my-6 overflow-hidden flex items-center justify-center w-full relative">
          <div className="text-[12rem] xl:text-[200px] leading-[0.8] tracking-tight font-[var(--font-serif)] text-white/80 select-none whitespace-nowrap overflow-hidden flex min-w-min text-center mx-auto opacity-90">
            Herald Labs
          </div>
        </div>

        <div className="text-[0.65rem] text-[var(--muted)]">Built for regulated teams</div>
      </Container>
    </footer>
  );
}
