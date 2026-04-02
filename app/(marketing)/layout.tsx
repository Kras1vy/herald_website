import { Footer } from "@/components/marketing/Footer";
import { TopNav } from "@/components/marketing/TopNav";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <div className="min-h-dvh">
      <TopNav />
      <div className="grid min-h-[calc(100svh-4.25rem)] grid-cols-1">
        <main>
          {children}
          <Footer email={email} />
        </main>
      </div>
    </div>
  );
}
