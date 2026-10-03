import Link from "next/link";
import Header, { Brand } from "@/components/experience/Header";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "sales@heraldlabs.ca";
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <Link href="/" aria-label="Herald home">
              <Brand />
            </Link>
            <p>
              Clarity for the relationships
              <br />
              that move business forward.
            </p>
          </div>
          <div>
            <span>Explore</span>
            <Link href="/banks">For banks</Link>
            <Link href="/companies">For companies</Link>
            <Link href="/materials">Materials</Link>
          </div>
          <div>
            <span>Start a conversation</span>
            <Link href="/book">Book a walkthrough ↗</Link>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Herald Labs</span>
          <span>Built in Canada. Made for connection.</span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
