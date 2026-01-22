import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { materials } from "@/content/materials";

const kindLabel: Record<(typeof materials)[number]["kind"], string> = {
  deck: "Deck",
  "one-pager": "One‑pager",
  "case-study": "Case study",
  security: "Security",
  demo: "Demo",
};

export default function MaterialsPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "sales@heraldlabs.ca";
  return (
    <div className="border-b hairline">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-6">
          <div className="label text-[0.65rem] text-neutral-600">Materials</div>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl">
            Marketing assets to support evaluation and procurement.
          </h1>
          <p className="max-w-prose text-sm text-neutral-700 sm:text-base">
            Keep this page as a clean hub your boss can open during calls. Replace placeholder links
            with PDFs, Notion pages, or secure downloads.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {materials.map((m) => (
            <div
              key={m.title}
              id={m.id}
              className="scroll-mt-24 rounded-3xl border hairline bg-[var(--surface)] p-6 shadow-[var(--shadow)]"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="grid gap-2">
                  <div className="caps text-[0.7rem] font-[var(--font-mono)] text-neutral-600">
                    {kindLabel[m.kind]}
                  </div>
                  <div className="text-base font-semibold">{m.title}</div>
                  <div className="text-sm text-neutral-700">{m.description}</div>
                </div>
                {m.href === "#" ? (
                  <a
                    className="caps mt-1 text-xs text-neutral-700 underline decoration-black/20 hover:decoration-black/50"
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Request: ${m.title}`)}`}
                  >
                    Request
                  </a>
                ) : (
                  <Link
                    className="caps mt-1 text-xs text-neutral-700 underline decoration-black/20 hover:decoration-black/50"
                    href={m.href}
                  >
                    Open
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-xs text-neutral-600">
          Tip: For bank buyers, usually the fastest path is{" "}
          <span className="font-[var(--font-mono)]">
            Deck → One‑pager → Security summary → Demo
          </span>
          .
        </div>
      </Container>
    </div>
  );
}
