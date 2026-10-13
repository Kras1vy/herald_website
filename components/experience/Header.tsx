"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import HeraldWordmark from "./HeraldWordmark";

export function Brand() {
  return (
    <span className="brand" role="img" aria-label="herald">
      <HeraldWordmark />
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
    <header
      className={`site-header audience-header ${companies ? "business-header" : "bank-header"}`}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header-inner">
        <Link
          href={companies ? "/companies" : "/"}
          aria-label="Herald home"
          onClick={() => setOpen(false)}
        >
          <Brand />
        </Link>
        <span className="brand-audience">{companies ? "for business" : "for banks"}</span>
        <Link className="audience-crosslink" href={companies ? "/banks" : "/companies"}>
          {companies ? "For banks" : "For companies"} <span aria-hidden="true">↗</span>
        </Link>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <Link
            href={`${companies ? "/companies" : "/banks"}#platform`}
            onClick={() => setOpen(false)}
          >
            {companies ? "Your workspace" : "The platform"}
          </Link>
          <Link
            href={`${companies ? "/companies" : "/banks"}#questions`}
            onClick={() => setOpen(false)}
          >
            Questions
          </Link>
          <Link
            className="nav-cta"
            href={companies ? "/companies#get-started" : "/book"}
            onClick={() => setOpen(false)}
          >
            {companies ? "Get started" : "Book a walkthrough"} <span aria-hidden="true">↗</span>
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
