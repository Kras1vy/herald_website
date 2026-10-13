"use client";
import Link from "next/link";
import { useState } from "react";
import HeraldMark from "./HeraldMark";

const bankStages = [
  {
    name: "Onboarding",
    eyebrow: "COMPANY FILE",
    title: "Start with the whole company.",
    status: "In preparation",
    rows: [
      ["Company profile", "Received"],
      ["Ownership information", "Requested"],
      ["Verification status", "Pending review"],
    ],
    note: "Keep information requests connected to the company.",
  },
  {
    name: "Underwriting",
    eyebrow: "CREDIT ASSESSMENT",
    title: "Bring evidence to your judgment.",
    status: "Analyst draft",
    rows: [
      ["Financial statements", "Available for review"],
      ["Risks & mitigants", "Analyst assessment"],
      ["Recommendation", "In preparation"],
    ],
    note: "The assessment belongs to your team. The context stays close.",
  },
  {
    name: "Facilities",
    eyebrow: "FACILITY RECORD",
    title: "Keep the terms in view.",
    status: "Illustrative facility",
    rows: [
      ["Facility type", "Revolving credit"],
      ["Commitment", "$12,000,000"],
      ["Reporting frequency", "Quarterly"],
    ],
    note: "Connect the agreement, obligations and borrower record.",
  },
  {
    name: "Monitoring",
    eyebrow: "ONGOING REVIEW",
    title: "Give the next step an owner.",
    status: "Needs review",
    rows: [
      ["Reported leverage", "3.80×"],
      ["Agreement threshold", "≤ 3.50×"],
      ["Follow-up", "Credit team review"],
    ],
    note: "Review the source, assess the change and agree the next action.",
  },
];
export default function AudienceHero({ companies }: { companies: boolean }) {
  const [stage, setStage] = useState(0);
  const [request, setRequest] = useState(0);
  const selected = bankStages[stage];
  if (companies)
    return (
      <section className="business-hero">
        <div className="business-hero-copy hero-reveal">
          <div className="audience-kicker">
            <span className="signal-dot" /> HERALD FOR BUSINESS
          </div>
          <h1>
            Your banks.
            <br />
            Your business.
            <br />
            <span>On the same page.</span>
          </h1>
          <p>
            A clear place for bank requests, company documents and your financing. Less chasing.
            More moving forward.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#get-started">
              How to get started <span aria-hidden="true">↗</span>
            </a>
            <a className="button-text" href="#platform">
              Explore your workspace <span aria-hidden="true">↓</span>
            </a>
          </div>
          <small>For companies working with banks that use Herald.</small>
        </div>
        <div className="business-desk hero-art">
          <div className="business-desk-caption">
            <span>YOUR SIDE OF THE RELATIONSHIP</span>
            <span>01 — 03</span>
          </div>
          <div className="business-inbox">
            <div className="inbox-top">
              <span className="inbox-monogram">N</span>
              <div>
                <strong>Northstar Manufacturing</strong>
                <small>Your company workspace</small>
              </div>
              <span className="inbox-menu" aria-hidden="true">
                ···
              </span>
            </div>
            <h2>A little more clarity.</h2>
            <p>Here’s what needs your attention.</p>
            <fieldset className="request-selector" aria-label="Explore company requests">
              {["Company verification", "Quarterly financials", "Facility review"].map(
                (label, index) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={request === index}
                    aria-controls="company-request-preview"
                    onClick={() => setRequest(index)}
                  >
                    <span className="request-icon" aria-hidden="true">
                      {["◎", "↥", "↗"][index]}
                    </span>
                    <span>
                      <b>{label}</b>
                      <small>
                        {
                          [
                            "Onboarding · Information requested",
                            "Reporting · Document requested",
                            "Financing · Upcoming review",
                          ][index]
                        }
                      </small>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </button>
                ),
              )}
            </fieldset>
            <div
              className="request-detail"
              id="company-request-preview"
              aria-live="polite"
              aria-atomic="true"
            >
              <span>YOUR NEXT STEP</span>
              <h3>
                {
                  [
                    "Complete the company picture.",
                    "Keep the right document close.",
                    "Prepare for the conversation.",
                  ][request]
                }
              </h3>
              <p>
                {
                  [
                    "Review the information your bank has requested for onboarding and verification.",
                    "Share the requested financial statements with the bank, in the context of its request.",
                    "See the facility information and outstanding requests before your next bank review.",
                  ][request]
                }
              </p>
            </div>
            <div className="inbox-bottom">
              <HeraldMark />
              <span>Illustrative workspace · Sample data</span>
            </div>
          </div>
          <div className="business-note">
            <span aria-hidden="true">↳</span> Your documents. Your next steps.
            <br />
            Together with your banking team.
          </div>
        </div>
      </section>
    );
  return (
    <section className="bank-hero">
      <div className="bank-hero-text hero-reveal">
        <div className="audience-kicker">
          <span className="signal-dot" /> FOR COMMERCIAL LENDING TEAMS
        </div>
        <h1>
          One relationship.
          <br />
          <span>
            Every stage
            <br />
            of credit.
          </span>
        </h1>
        <p>
          Connect company onboarding, underwriting, facilities and ongoing reviews. One platform for
          your bank and the companies you serve.
        </p>
        <div className="hero-actions">
          <Link className="button-primary" href="/book">
            Request a walkthrough <span aria-hidden="true">↗</span>
          </Link>
          <a className="button-text" href="#platform">
            Explore the workflow <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="bank-hero-signoff">
          The context stays connected. The judgment stays yours.
        </div>
      </div>
      <div className="bank-case hero-art">
        <div className="case-top">
          <span>
            <HeraldMark /> CREDIT WORKSPACE
          </span>
          <span>Illustrative product view</span>
        </div>
        <div className="case-company">
          <div>
            <small>ONE CONNECTED COMPANY RECORD</small>
            <h2>
              Northstar
              <br />
              Manufacturing
            </h2>
          </div>
          <span className="case-avatar">NM</span>
        </div>
        <fieldset className="case-stages" aria-label="Explore the credit lifecycle">
          {bankStages.map((item, index) => (
            <button
              type="button"
              key={item.name}
              aria-pressed={stage === index}
              aria-controls="bank-stage-preview"
              onClick={() => setStage(index)}
            >
              <span>0{index + 1}</span>
              {item.name}
            </button>
          ))}
        </fieldset>
        <div className="case-content" id="bank-stage-preview" aria-live="polite" aria-atomic="true">
          <div className="case-content-heading">
            <span>{selected.eyebrow}</span>
            <span className={`case-status status-${stage}`}>{selected.status}</span>
          </div>
          <h3 key={stage}>{selected.title}</h3>
          <div className="case-rows">
            {selected.rows.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="case-note">
            <span aria-hidden="true">↳</span>
            {selected.note}
          </div>
        </div>
        <div className="case-bottom">
          <span>
            <i /> Bank team ↔ Company workspace
          </span>
          <span>Sample data</span>
        </div>
      </div>
      <div className="bank-hero-rail">
        <span>01 / COLLECT</span>
        <i />
        <span>02 / ASSESS</span>
        <i />
        <span>03 / STRUCTURE</span>
        <i />
        <span>04 / FOLLOW THROUGH</span>
      </div>
    </section>
  );
}
