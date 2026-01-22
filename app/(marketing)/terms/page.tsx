import { Container } from "@/components/ui/Container";

export default function TermsPage() {
  return (
    <div className="border-b hairline">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-6">
          <div className="label text-[0.65rem] text-neutral-600">Legal</div>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl">Terms</h1>
          <div className="max-w-prose text-sm text-neutral-700 sm:text-base">
            <p>
              Placeholder terms. Replace with your counsel-approved terms, including acceptable use,
              limitations, and procurement-friendly language where applicable.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
