"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import HeraldMark from "./HeraldMark";
import SignalDesk from "./SignalDesk";

const SignalSculpture = dynamic(() => import("./SignalSculpture"), { ssr: false });
type Audience = "banks" | "companies";
const bankSteps = [
  {
    title: "Start with the source.",
    text: "Bring credit agreements and financial reports into a structured borrower record. Keep the details close to the decision.",
    label: "Collect the evidence",
  },
  {
    title: "Find what matters.",
    text: "Use AI to extract terms, covenants and financial metrics. Your team reviews the output and stays in control of the interpretation.",
    label: "Review the intelligence",
  },
  {
    title: "Keep the whole picture.",
    text: "Connect facilities, payment schedules and portfolio views. See what needs attention before the next review begins.",
    label: "Monitor the relationship",
  },
];
const companySteps = [
  {
    title: "Bring it all together.",
    text: "Keep company documents and bank requests in one workspace. Give your team a clear place to prepare the next submission.",
    label: "Organize your information",
  },
  {
    title: "Know your next move.",
    text: "See what your bank has requested, what you have shared and what still needs attention. Keep the conversation connected to the work.",
    label: "Move the conversation forward",
  },
  {
    title: "Stay ahead of what’s due.",
    text: "Bring your financing, upcoming payments and reporting obligations into view. Make the next deadline part of the plan.",
    label: "Manage your financing",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className="arrow">
      {diagonal ? "↗" : "→"}
    </span>
  );
}
function Check() {
  return (
    <span className="check" aria-hidden="true">
      ✓
    </span>
  );
}
function Sparkline() {
  return (
    <svg className="sparkline" viewBox="0 0 340 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#648449" stopOpacity=".2" />
          <stop offset="1" stopColor="#648449" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 82C22 82 20 61 43 66S71 48 96 52 113 28 139 41 166 19 194 27 222 12 249 19 275 2 300 10 321 3 340 4V100H0Z"
        fill="url(#chart-fill)"
      />
      <path
        className="chart-line"
        d="M0 82C22 82 20 61 43 66S71 48 96 52 113 28 139 41 166 19 194 27 222 12 249 19 275 2 300 10 321 3 340 4"
        stroke="#648449"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function ProductStage({ step, companies }: { step: number; companies: boolean }) {
  return (
    <div className="product-stage" data-step={step}>
      <div className="stage-grid" aria-hidden="true" />
      <div className="stage-topline">
        <span>
          <i /> Herald workspace
        </span>
        <span>Illustrative product view</span>
      </div>
      <div className="stage-layer document-layer" aria-hidden={step !== 0}>
        <div className="floating-file file-back">
          <span className="file-type">PDF</span>
          <p>{companies ? "Company overview" : "Financial statements"}</p>
          <div className="document-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="floating-file file-front">
          <div className="file-heading">
            <span className="file-type">PDF</span>
            <span>Northstar Manufacturing</span>
          </div>
          <h3>{companies ? "Your company.\nReady to share." : "Credit agreement"}</h3>
          <p className="document-sub">
            {companies ? "Company documents" : "Senior secured revolving facility"}
          </p>
          <div className="document-lines">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="document-highlight">
            {companies ? "Financial statements · FY 2025" : "7.02  Financial covenants"}
            <br />
            <b>{companies ? "Prepared for bank review" : "Maximum total leverage ratio: 3.50×"}</b>
          </div>
          <div className="document-lines">
            <i />
            <i />
            <i />
          </div>
          <div className="scan-line" />
        </div>
        <div className="stage-toast">
          <span className="toast-icon">↥</span>
          <div>
            <b>
              {companies ? "One place for every request" : "From document to structured record"}
            </b>
            <small>
              {companies
                ? "Documents stay connected to your company"
                : "Agreements, financials and borrower context"}
            </small>
          </div>
        </div>
      </div>
      <div className="stage-layer intelligence-layer" aria-hidden={step !== 1}>
        <div className="intelligence-card">
          <div className="panel-header">
            <span className="small-brand">
              <HeraldMark />
            </span>
            <span>{companies ? "Requests & next steps" : "Agreement intelligence"}</span>
            <span className="status-pill">{companies ? "In progress" : "For review"}</span>
          </div>
          <h3>{companies ? "A clear path forward." : "The detail. Without the search."}</h3>
          <p>
            {companies
              ? "Northstar Manufacturing · Bank workspace"
              : "Northstar Manufacturing · Credit agreement"}
          </p>
          <div className="data-row">
            <span>{companies ? "Annual financial statements" : "Facility type"}</span>
            <b>{companies ? "Shared" : "Revolving credit"}</b>
          </div>
          <div className="data-row">
            <span>{companies ? "Updated company profile" : "Commitment"}</span>
            <b>{companies ? "Shared" : "$12,000,000"}</b>
          </div>
          <div className="data-row highlighted">
            <span>{companies ? "Quarterly financials" : "Leverage covenant"}</span>
            <b>{companies ? "Requested" : "≤ 3.50×"}</b>
          </div>
          <div className="data-row">
            <span>{companies ? "Relationship review" : "Reporting frequency"}</span>
            <b>{companies ? "Next step" : "Quarterly"}</b>
          </div>
          <div className="source-note">
            <span>↳</span>
            {companies
              ? "See the request. Share the document. Keep the context."
              : "Source: §7.02 · Review and confirm before applying."}
          </div>
        </div>
      </div>
      <div className="stage-layer portfolio-layer" aria-hidden={step !== 2}>
        <div className="portfolio-card">
          <div className="panel-header">
            <span className="small-brand">
              <HeraldMark />
            </span>
            <span>{companies ? "Your financing" : "Portfolio overview"}</span>
            <span className="status-pill">Sample data</span>
          </div>
          <div className="portfolio-metrics">
            <div>
              <small>{companies ? "Total facilities" : "Portfolio exposure"}</small>
              <strong>
                {companies ? "$18.4" : "$248.6"}
                <em>m</em>
              </strong>
            </div>
            <div>
              <small>{companies ? "Bank relationships" : "Borrowers"}</small>
              <strong>{companies ? "03" : "42"}</strong>
            </div>
          </div>
          <Sparkline />
          <div className="portfolio-table">
            <div>
              <span>{companies ? "Upcoming obligations" : "Borrower"}</span>
              <span>{companies ? "Due date" : "Review status"}</span>
            </div>
            {(companies
              ? [
                  ["Interest payment", "Oct 15"],
                  ["Quarterly reporting", "Oct 31"],
                  ["Facility review", "Nov 12"],
                ]
              : [
                  ["Northstar Manufacturing", "Review due"],
                  ["Cedar Logistics", "In review"],
                  ["Atlas Infrastructure", "Up to date"],
                ]
            ).map(([name, status], index) => (
              <div key={name}>
                <b>
                  <i className={`table-dot dot-${index}`} />
                  {name}
                </b>
                <span>{status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="stage-toast mini-toast">
          <span className="toast-icon">↗</span>
          <div>
            <b>
              {companies
                ? "Your next deadline, in view."
                : "From a single facility to the full portfolio."}
            </b>
            <small>
              {companies
                ? "Keep obligations connected to financing"
                : "Connected records. Clearer reviews."}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing({
  audience,
  contactEmail,
}: {
  audience: Audience;
  contactEmail: string;
}) {
  const companies = audience === "companies";
  const root = useRef<HTMLDivElement>(null);
  const journey = useRef<HTMLElement>(null);
  const scrollJourney = useRef<ScrollTrigger | null>(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const steps = companies ? companySteps : bankSteps;
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".hero-reveal", {
          y: 36,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "all",
        });
        gsap.from(".hero-art", {
          opacity: 0,
          scale: 0.86,
          rotation: -8,
          duration: 1.8,
          ease: "power3.out",
          clearProps: "all",
        });
        gsap.to(".hero-art-inner", {
          y: 100,
          rotation: 8,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        });
        gsap.fromTo(
          ".thesis-highlight",
          { backgroundSize: "0% 100%" },
          {
            backgroundSize: "100% 100%",
            ease: "none",
            scrollTrigger: { trigger: ".thesis", start: "top 75%", end: "bottom 60%", scrub: true },
          },
        );
        gsap.fromTo(
          ".connection-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".connection-section",
              start: "top 80%",
              end: "center 50%",
              scrub: true,
            },
          },
        );
      }, root);
      return () => context.revert();
    });
    media.add(
      "(min-width: 1000px) and (min-height: 820px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = ScrollTrigger.create({
          trigger: journey.current,
          start: "top 100px",
          end: "+=1100",
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => setStep(Math.min(2, Math.floor(self.progress * 3))),
        });
        scrollJourney.current = trigger;
        return () => {
          trigger.kill();
          scrollJourney.current = null;
        };
      },
    );
    return () => media.revert();
  }, []);
  function selectStep(index: number) {
    const trigger = scrollJourney.current;
    if (trigger)
      window.scrollTo({
        top: trigger.start + ((index + 0.15) / 3) * (trigger.end - trigger.start),
        behavior: "instant",
      });
    setStep(index);
  }
  const features = companies
    ? [
        [
          "Your banks. One workspace.",
          "A connected view of your banking relationships and financing, without rebuilding the picture every time.",
          "relationships",
        ],
        [
          "Every request has a place.",
          "Complete company verification, answer document requests and message your banking team in context.",
          "requests",
        ],
        [
          "Make room for what’s next.",
          "See payments and reporting deadlines together, so your team can prepare with context.",
          "calendar",
        ],
      ]
    : [
        [
          "Turn risk into a next step.",
          "Track covenant tests, overdue payments and missing documents. Give follow-up actions an owner and a deadline.",
          "relationships",
        ],
        [
          "Give every review a head start.",
          "Extract key terms and financial metrics with AI, then bring your team’s judgment to the review.",
          "requests",
        ],
        [
          "Keep the next obligation in view.",
          "Connect payment schedules, covenant deadlines and review meetings to the borrower.",
          "calendar",
        ],
      ];
  const questions = companies
    ? [
        [
          "What is Herald for companies?",
          "Herald is a workspace for managing bank relationships, company documents, financing information and requests. It gives your team a shared view of the work around business financing.",
        ],
        [
          "Does my bank need to use Herald?",
          "Yes. Herald for Business connects companies with banks that use Herald. Most companies join through an invitation from their bank. If your bank isn’t on Herald yet, talk to us about the next step.",
        ],
        [
          "Does Herald provide loans?",
          "Herald provides software. Lending terms, eligibility and credit decisions remain with your bank or financing provider.",
        ],
        [
          "How do we get started?",
          "Book a conversation with the Herald team. We’ll walk through your bank relationships, the workflows you need and the available onboarding path.",
        ],
        [
          "Can we see it with our own workflow?",
          "Yes. Tell us how your team handles financing and bank requests today. We can focus the walkthrough on the parts that matter to you.",
        ],
      ]
    : [
        [
          "Where does Herald fit in our credit workflow?",
          "Herald connects document analysis, borrower and facility records, covenant monitoring and portfolio analytics. In a walkthrough, we’ll map those capabilities to your current process and identify what needs to connect to your existing systems.",
        ],
        [
          "Does Herald replace our core banking system?",
          "No. Herald sits alongside your core systems as a credit workspace. We’ll discuss integration needs and data flows as part of your evaluation.",
        ],
        [
          "Does AI make credit decisions?",
          "No. AI assists with extracting and structuring information from agreements and financial reports. Your team remains responsible for reviewing the output, interpreting risk and making credit decisions.",
        ],
        [
          "How do we assess security and deployment?",
          "We’ll discuss your access, data handling, hosting and vendor review requirements during evaluation, and share the available security materials. Specific controls and deployment arrangements should be confirmed for your implementation.",
        ],
        [
          "What happens in a demo?",
          "We walk through a borrower record, document analysis and portfolio monitoring, then discuss your workflow and evaluation criteria. Bring your questions about implementation, data and reporting.",
        ],
      ];
  return (
    <div
      ref={root}
      className={`experience ${companies ? "company-experience" : "bank-experience"} ${paused ? "motion-paused" : ""}`}
    >
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-reveal audience-kicker">
            <span className="signal-dot" />
            {companies
              ? "A clearer way to work with your banks"
              : "Intelligence for the credit lifecycle"}
          </div>
          <h1 className="hero-reveal">
            {companies ? (
              <>
                Business financing.
                <br />
                In clear view.
              </>
            ) : (
              <>
                Credit, in
                <br />
                clear view.
              </>
            )}
          </h1>
          <p className="hero-reveal hero-description">
            {companies
              ? "Answer bank requests, share documents and track your financing. One workspace. A lot less back-and-forth."
              : "One workspace for credit agreements, covenant monitoring and borrower follow-ups. Know what needs attention across your portfolio."}
          </p>
          <div className="hero-reveal hero-actions">
            <Link className="button-primary" href="/book">
              {companies ? "Meet your new workspace" : "See Herald in action"}
              <Arrow diagonal />
            </Link>
            <a className="button-text" href="#platform">
              Explore the platform <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-reveal hero-footnote">
            {companies
              ? "Built around your banking relationships."
              : "For commercial lending, credit and portfolio teams."}
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-art-inner">
            <div className="orbital-orbit orbit-one" />
            <div className="orbital-orbit orbit-two" />
            <SignalSculpture paused={paused} />
            <div className="sculpture-center">
              <HeraldMark />
            </div>
            <div className="signal-label label-source">
              <span className="label-square" /> {companies ? "Your documents" : "Source documents"}
            </div>
            <div className="signal-label label-intelligence">
              <span className="label-square" />{" "}
              {companies ? "Your financing" : "Connected intelligence"}
              <span className="signal-dot" />
            </div>
            <span className="orbital-coordinate coordinate-one">Clarity at every stage</span>
          </div>
          <button
            type="button"
            className="motion-toggle"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
            {paused ? "Play motion" : "Pause motion"}
          </button>
        </div>
        <div className="hero-bottom">
          <span>
            {companies
              ? "Less back-and-forth. More forward."
              : "A complete view. A more informed decision."}
          </span>
          <span>
            Discover Herald <span aria-hidden="true">↓</span>
          </span>
        </div>
      </section>
      <section className="capability-strip" aria-label="Platform capabilities">
        {(companies
          ? [
              "Bank relationships",
              "Verification & documents",
              "Requests & messages",
              "Payments & deadlines",
            ]
          : [
              "Document intelligence",
              "Borrower monitoring",
              "Payment schedules",
              "Covenants & risk actions",
            ]
        ).map((item, index) => (
          <span key={item}>
            <span className="capability-icon" aria-hidden="true">
              {["⌘", "◈", "◷", "▥"][index]}
            </span>
            {item}
          </span>
        ))}
      </section>
      <section className="thesis section-shell">
        <div className="section-caption">
          {companies ? "A little less complexity." : "Credit is complex."}
          <br />
          {companies ? "A lot more perspective." : "Clarity is a choice."}
        </div>
        <div>
          <h2>
            {companies ? (
              <>
                Your next move shouldn’t
                <br className="desktop-break" /> get lost in{" "}
                <span className="thesis-highlight">the back-and-forth.</span>
              </>
            ) : (
              <>
                The full story is there.
                <br />
                See how <span className="thesis-highlight">it all connects.</span>
              </>
            )}
          </h2>
          <p>
            {companies
              ? "Documents in one thread. Requests in another. Deadlines in someone’s calendar. Herald brings the work around financing into one shared picture."
              : "Agreements in folders. Financials in spreadsheets. Follow-ups in inboxes. Herald brings the information behind your credit relationships together, so your team can focus on what it means."}
          </p>
        </div>
      </section>
      <section className="journey-section section-shell" id="platform" ref={journey}>
        <div className="journey-heading">
          <span className="section-caption">
            {companies ? "Your workspace, connected" : "From evidence to perspective"}
          </span>
          <h2>{companies ? "Everything moves together." : "Follow the signal."}</h2>
          <p>Explore a {companies ? "company’s" : "borrower’s"} journey through Herald.</p>
        </div>
        <div className="journey-layout">
          <div className="journey-controls" role="tablist" aria-label="Explore the workflow">
            {steps.map((item, index) => (
              <button
                type="button"
                key={item.label}
                id={`step-tab-${index}`}
                role="tab"
                aria-selected={step === index}
                aria-controls="workflow-panel"
                tabIndex={step === index ? 0 : -1}
                onKeyDown={(event) => {
                  if (
                    ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(
                      event.key,
                    )
                  ) {
                    event.preventDefault();
                    const next =
                      event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? 2
                          : (index +
                              (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : 2)) %
                            3;
                    selectStep(next);
                    document.getElementById(`step-tab-${next}`)?.focus();
                  }
                }}
                onClick={() => selectStep(index)}
                className={`journey-step ${step === index ? "active" : ""}`}
              >
                <span className="step-number">0{index + 1}</span>
                <span className="step-content">
                  <span className="step-label">{item.label}</span>
                  <strong>{item.title}</strong>
                  <span className="step-description">{item.text}</span>
                </span>
                <span className="step-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            ))}
          </div>
          <div id="workflow-panel" role="tabpanel" aria-labelledby={`step-tab-${step}`}>
            <ProductStage step={step} companies={companies} />
            <div className="stage-caption">
              <span>0{step + 1} / 03</span>
              <p>{steps[step].label}</p>
              <div className="stage-dots" aria-hidden="true">
                {[0, 1, 2].map((index) => (
                  <i key={index} className={index === step ? "active" : ""} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="feature-section section-shell" id="possibilities">
        <div className="feature-intro">
          <h2>
            {companies ? (
              <>
                Built for the business
                <br />
                behind the numbers.
              </>
            ) : (
              <>
                Every detail matters.
                <br />
                So does the bigger picture.
              </>
            )}
          </h2>
          <p>
            {companies
              ? "A home for the financial relationships that help your business grow."
              : "Give your team a connected workspace for the work that happens between decisions."}
          </p>
        </div>
        <div className="feature-grid">
          {features.map(([title, description, type], index) => (
            <article className="feature" key={title}>
              <div className={`feature-visual visual-${type}`} aria-hidden="true">
                {index === 0 ? (
                  <>
                    <div className="network-center">
                      <HeraldMark />
                    </div>
                    <div className="network-node n1">{companies ? "Bank A" : "Borrower"}</div>
                    <div className="network-node n2">{companies ? "Bank B" : "Facility"}</div>
                    <div className="network-node n3">{companies ? "Bank C" : "Portfolio"}</div>
                    <svg viewBox="0 0 300 180" aria-hidden="true">
                      <path
                        d="M150 90 60 42M150 90 246 70M150 90 92 148"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                    </svg>
                  </>
                ) : index === 1 ? (
                  <div className="mini-document">
                    <span>{companies ? "Document request" : "Credit agreement"}</span>
                    <i />
                    <i />
                    <div>
                      <Check />
                      {companies ? "Financial statements shared" : "Key terms extracted"}
                    </div>
                    <i />
                  </div>
                ) : (
                  <div className="calendar-preview">
                    <span>October</span>
                    <div className="calendar-week">
                      {["M", "T", "W", "T", "F"].map((day, dayIndex) => (
                        <span key={["mon", "tue", "wed", "thu", "fri"][dayIndex]}>{day}</span>
                      ))}
                    </div>
                    <div className="calendar-dates">
                      {[13, 14, 15, 16, 17].map((day) => (
                        <span key={day} className={day === 15 ? "due" : ""}>
                          {day}
                        </span>
                      ))}
                    </div>
                    <div className="calendar-event">
                      <i />
                      {companies ? "Upcoming payment" : "Borrower review"}
                      <span>15 Oct</span>
                    </div>
                  </div>
                )}
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <SignalDesk companies={companies} />
      <section className="connection-section">
        <div className="section-shell connection-inner">
          <div className="connection-heading">
            <span className="section-caption">Two perspectives. One connection.</span>
            <h2>
              {companies
                ? "Good relationships\nstart with clarity."
                : "Better credit starts\nwith better connections."}
            </h2>
            <p>
              {companies
                ? "Give your team and your banks a clearer way to work together, from the first request to the next milestone."
                : "Connect the work inside your bank with the companies on the other side. Keep information moving and relationships in focus."}
            </p>
          </div>
          <div className="connection-diagram">
            <div className="connection-line" />
            <div className="connection-end">
              <span className="building-icon" aria-hidden="true">
                ▥
              </span>
              <b>The bank</b>
              <small>Insight & oversight</small>
            </div>
            <div className="connection-hub">
              <HeraldMark />
            </div>
            <div className="connection-end">
              <span className="building-icon" aria-hidden="true">
                ▦
              </span>
              <b>The company</b>
              <small>Context & confidence</small>
            </div>
          </div>
          <Link href={companies ? "/banks" : "/companies"} className="connection-link">
            Explore Herald for {companies ? "banks" : "companies"}
            <Arrow />
          </Link>
        </div>
      </section>
      <section className="evaluation-section section-shell">
        <div>
          <span className="section-caption">
            {companies ? "Start with your team" : "Built around your evaluation"}
          </span>
          <h2>
            {companies ? "Make the introduction." : "Trust starts with\nthe right questions."}
          </h2>
        </div>
        <div className="evaluation-copy">
          <p>
            {companies
              ? "Bring your current process. We’ll show you how Herald can bring your documents, banking relationships and financing into focus."
              : "A banking platform needs more than a good first impression. Let’s walk through your workflow, your data requirements and the way your team makes decisions."}
          </p>
          <ul>
            {(companies
              ? [
                  "A walkthrough of the company workspace",
                  "Your bank relationships and document flow",
                  "A clear conversation about getting started",
                ]
              : [
                  "A walkthrough mapped to your credit workflow",
                  "Security and data-handling discussion",
                  "Deployment, integration and evaluation planning",
                ]
            ).map((item) => (
              <li key={item}>
                <Check />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(companies ? "Herald company workspace walkthrough" : "Herald evaluation and security materials")}`}
            className="button-text"
          >
            {companies ? "Talk to our team" : "Request evaluation materials"}
            <Arrow diagonal />
          </a>
        </div>
      </section>
      <section className="questions-section section-shell" id="questions">
        <div>
          <span className="section-caption">A few things worth knowing</span>
          <h2>Clear answers.</h2>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing-section" id="contact">
        <div className="closing-orbits" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="section-caption">See what comes into focus</span>
        <h2>
          {companies ? (
            <>
              Your business.
              <br />
              Your next chapter.
            </>
          ) : (
            <>
              A clearer view.
              <br />A stronger next move.
            </>
          )}
        </h2>
        <Link href="/book" className="button-primary">
          {companies ? "Let’s meet" : "Let’s talk credit"}
          <Arrow diagonal />
        </Link>
        <p>A focused conversation. A walkthrough built around you.</p>
      </section>
    </div>
  );
}
