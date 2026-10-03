"use client";
import { useState } from "react";
import HeraldMark from "./HeraldMark";

const bankScenarios = [
  {
    id: "covenant",
    label: "Covenant test",
    source: "Quarterly financials",
    detail: "Total leverage ratio",
    value: "3.80×",
    limit: "Agreed limit ≤ 3.50×",
    title: "Leverage covenant breached",
    action: "Review the breach and document the next step.",
    owner: "Relationship manager",
    status: "Needs review",
    note: "Financial covenants are tested against the borrower’s figures. The next step belongs to your team.",
  },
  {
    id: "payment",
    label: "Overdue payment",
    source: "Facility payment schedule",
    detail: "Instalment status",
    value: "Past due",
    limit: "Payment not yet confirmed",
    title: "Payment follow-up required",
    action: "Contact the borrower and reconcile the payment.",
    owner: "Relationship manager",
    status: "Follow-up due",
    note: "Payment schedules stay tied to the facility. Overdue obligations become visible work, with an owner.",
  },
  {
    id: "document",
    label: "Missing document",
    source: "Quarterly reporting request",
    detail: "Required document",
    value: "Not received",
    limit: "Submission deadline has passed",
    title: "Reporting request overdue",
    action: "Follow up on the outstanding financial statements.",
    owner: "Relationship manager",
    status: "Awaiting borrower",
    note: "Document requests carry due dates and status. Your team can see what is missing and follow up in context.",
  },
];
const companyScenarios = [
  {
    id: "request",
    label: "Bank requests",
    source: "Your bank’s request",
    detail: "Quarterly financial statements",
    value: "Ready to share",
    limit: "Upload against the exact request",
    title: "A request with a clear next step",
    action: "Share the requested document and follow its review status.",
    owner: "Finance team",
    status: "In progress",
    note: "Required items, due dates and clarifications stay together. See what the bank needs without searching through email.",
  },
  {
    id: "verification",
    label: "Verification",
    source: "Company onboarding",
    detail: "Company & identity checks",
    value: "Step by step",
    limit: "Checks requested by your bank",
    title: "The right person. The right check.",
    action: "Complete company verification and invite the people your bank needs to verify.",
    owner: "Company administrator",
    status: "To complete",
    note: "Company checks and individual identity checks have their own status. Identity-only seats keep access focused on the task.",
  },
  {
    id: "conversation",
    label: "Bank messages",
    source: "Your banking relationship",
    detail: "A question about a request",
    value: "In context",
    limit: "Connected to your banking team",
    title: "A direct line to your bank",
    action: "Ask a question or clarify a request with the people managing your relationship.",
    owner: "Your banking team",
    status: "Conversation",
    note: "Keep the conversation next to the documents, requests and financing it belongs to.",
  },
];
export default function SignalDesk({ companies }: { companies: boolean }) {
  const [selected, setSelected] = useState(0);
  const scenarios = companies ? companyScenarios : bankScenarios;
  const scenario = scenarios[selected];
  return (
    <section className="signal-desk section-shell" aria-labelledby="signal-desk-title">
      <div className="desk-heading">
        <div>
          <span className="section-caption">
            {companies ? "Less chasing. More doing." : "The moment that matters"}
          </span>
          <h2 id="signal-desk-title">
            {companies ? (
              <>
                No more guessing.
                <br />
                Just the next step.
              </>
            ) : (
              <>
                A signal is only useful
                <br />
                if someone can act on it.
              </>
            )}
          </h2>
        </div>
        <p>
          {companies
            ? "Know what is needed, who’s involved and where things stand. Explore the everyday work of your company workspace."
            : "Bring risk out of the spreadsheet and into the workflow. See how a change becomes a clear, accountable next step."}
        </p>
      </div>
      <fieldset
        className="desk-tabs"
        aria-label={companies ? "Company workflow examples" : "Risk workflow examples"}
      >
        {scenarios.map((item, index) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {item.label}
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </fieldset>
      <div className="desk-scene" key={scenario.id}>
        <div className="desk-source">
          <div className="desk-source-heading">
            <span className="desk-source-symbol" aria-hidden="true">
              {companies ? "▤" : "◈"}
            </span>
            {scenario.source}
          </div>
          <div className="desk-source-body">
            <span>{scenario.detail}</span>
            <strong>{scenario.value}</strong>
            <small>{scenario.limit}</small>
            <div className={`desk-meter meter-${scenario.id}`} aria-hidden="true">
              <i />
              <b />
            </div>
          </div>
          <div className="desk-source-footer">
            {companies ? "Connected to your company" : "Northstar Manufacturing"}
            <span>Sample scenario</span>
          </div>
        </div>
        <div className="desk-connector" aria-hidden="true">
          <i />
          <span>
            <HeraldMark />
          </span>
          <i />
        </div>
        <div className="desk-action">
          <div className="desk-action-top">
            <span>{companies ? "Your workspace" : "Action Center"}</span>
            <span className="desk-status">{scenario.status}</span>
          </div>
          <h3>{scenario.title}</h3>
          <p>{scenario.action}</p>
          <div className="desk-owner">
            <span className="owner-avatar" aria-hidden="true">
              {companies ? "FT" : "RM"}
            </span>
            <div>
              <small>{companies ? "People involved" : "Assigned to"}</small>
              <b>{scenario.owner}</b>
            </div>
            <span className="desk-action-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </div>
      <div className="desk-bottom">
        <p>{scenario.note}</p>
        <span>Illustrative workflow · Sample data</span>
      </div>
    </section>
  );
}
