"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Brand() {
  return (
    <span className="brand">
      <svg viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <path d="M3 5h6v8h12V5h6v20h-6v-8H9v8H3z" fill="currentColor" />
        <path d="m12 3 6 3v18l-6 3z" fill="currentColor" opacity=".45" />
      </svg>
      herald<span className="brand-period">®</span>
    </span>
  );
}
export default function Header() {
  const pathname = usePathname();
  const companies = pathname === "/companies" || pathname === "/business";
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (pathname && !window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header-inner">
        <Link href="/" aria-label="Herald home" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav className="audience-nav" aria-label="Who Herald is for">
          <Link href="/banks" aria-current={!companies ? "page" : undefined}>
            For banks
          </Link>
          <Link href="/companies" aria-current={companies ? "page" : undefined}>
            For companies
          </Link>
        </nav>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <Link
            href={`${companies ? "/companies" : "/banks"}#platform`}
            onClick={() => setOpen(false)}
          >
            The platform
          </Link>
          <Link
            href={`${companies ? "/companies" : "/banks"}#questions`}
            onClick={() => setOpen(false)}
          >
            Questions
          </Link>
          <Link className="nav-cta" href="/book" onClick={() => setOpen(false)}>
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </div>
    </header>
  );
}
