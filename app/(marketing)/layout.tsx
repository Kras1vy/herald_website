import { Footer } from "@/components/marketing/Footer";
import { TopNav } from "@/components/marketing/TopNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WordmarkRail } from "@/components/marketing/WordmarkRail";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <div className="min-h-dvh">
      <TopNav />
      <div className="grid min-h-[calc(100svh-4.25rem)] grid-cols-1 lg:grid-cols-[160px_1fr]">
        <WordmarkRail />
        <main className="bg-[var(--bg)]">
          {children}
          <Footer email={email} />
        </main>

        {/* Theme toggle fixed at bottom left */}
        <div className="fixed bottom-12 left-4 z-50">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
