"use client";
import { useState } from "react";
export default function HeroWorkflow({ companies }: { companies: boolean }) {
  const [stage, setStage] = useState(0);
  const labels = companies
    ? ["The request", "Your documents", "The next step"]
    : ["The evidence", "The signal", "The next step"];
  return (
    <div className="hero-workflow">
      <div className="workflow-eyebrow">
        <span className="signal-dot" />{" "}
        {companies ? "ONBOARDING, IN FOCUS" : "MONITORING, IN FOCUS"} <span>DEMO</span>
      </div>
      <fieldset className="workflow-tabs" aria-label="Preview a Herald workflow">
        {labels.map((label, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={stage === index}
            onClick={() => setStage(index)}
          >
            <span>0{index + 1}</span>
            {label}
          </button>
        ))}
      </fieldset>
      <div className="workflow-scene" key={stage}>
        <div className="workflow-context">
          Northstar Manufacturing <span>↗</span>
        </div>
        <div className="workflow-document">
          <span className="workflow-file">{stage === 2 ? "↗" : stage === 1 ? "◈" : "↳"}</span>
          <div>
            <strong>
              {companies
                ? [
                    "Quarterly financials requested",
                    "Q3 financial statements",
                    "Ready for your bank",
                  ][stage]
                : ["Credit agreement", "Leverage covenant", "Review the variance"][stage]}
            </strong>
            <small>
              {companies
                ? [
                    "From your relationship manager",
                    "Connected to the bank request",
                    "Documents and context, together",
                  ][stage]
                : [
                    "Financial covenants · Section 7.02",
                    "Reported against the agreement",
                    "Northstar · Credit workspace",
                  ][stage]}
            </small>
          </div>
        </div>
        <div className="workflow-focus">
          <div className="workflow-focus-label">
            {companies
              ? ["REPORTING DEADLINE", "DOCUMENT STATUS", "NEXT ACTION"][stage]
              : ["MAXIMUM LEVERAGE", "REPORTED LEVERAGE", "FOLLOW-UP OWNER"][stage]}
          </div>
          <div className="workflow-value">
            {companies
              ? ["31 October", "Prepared", "Share & review"][stage]
              : ["3.50×", "3.80×", "Credit team"][stage]}
          </div>
          <p>
            {companies
              ? [
                  "See what’s needed, and when.",
                  "Keep the right file with the right request.",
                  "Keep the conversation with the work.",
                ][stage]
              : [
                  "Extracted from the source. Confirmed by your team.",
                  "0.30× above the covenant threshold.",
                  "Review the source. Agree the next action.",
                ][stage]}
          </p>
          <div className={`workflow-meter meter-${stage}`}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="workflow-footer">
          <span className={`workflow-badge badge-${stage}`}>
            {companies
              ? ["Requested", "Ready to share", "Your team stays in control"][stage]
              : ["Source linked", "Review needed", "Human judgment, always"][stage]}
          </span>
          <span>Illustrative data</span>
        </div>
      </div>
      <div className="workflow-bottom">
        <span>From scattered information to a clear next step.</span>
        <button
          type="button"
          aria-label="Show next workflow step"
          onClick={() => setStage((stage + 1) % 3)}
        >
          →
        </button>
      </div>
    </div>
  );
}
