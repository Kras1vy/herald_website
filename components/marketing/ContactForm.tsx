"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "error";

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "email";
  className?: string;
}) {
  return (
    <label className={cn("grid gap-2", className)}>
      <span className="label text-[0.65rem] text-neutral-700">{label}</span>
      <input
        className="h-12 w-full rounded-2xl border hairline bg-[color-mix(in_oklab,var(--ink)_7%,transparent)] px-4 text-sm text-[color:var(--ink)] placeholder:text-[color:color-mix(in_oklab,var(--ink)_45%,transparent)] outline-none focus:bg-[color-mix(in_oklab,var(--ink)_5%,transparent)] focus-visible:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--ink)_35%,transparent)]"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export function ContactForm({
  contactEmail,
  layout = "stacked",
}: {
  contactEmail: string;
  layout?: "stacked" | "wide";
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [message, setMessage] = useState("");

  // Honeypot field (hidden)
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent("Herald — inquiry");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nOrg: ${org}\n\n${message}`);
    return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }, [contactEmail, email, message, name, org]);

  return (
    <form
      className={cn("grid gap-5", layout === "wide" ? "max-w-none" : undefined)}
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("sending");
        setError(null);

        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, org, message, website }),
          });

          if (!res.ok) {
            const data = (await res.json().catch(() => null)) as null | { error?: string };
            setStatus("error");
            setError(data?.error ?? "Failed to send");
            return;
          }

          // Clear form after a successful submit.
          setName("");
          setEmail("");
          setOrg("");
          setMessage("");
          setWebsite("");
          setStatus("sent");
        } catch {
          setStatus("error");
          setError("Network error");
        }
      }}
    >
      <div className={cn("grid gap-4", layout === "wide" ? "lg:grid-cols-2" : "sm:grid-cols-2")}>
        <Field label="Name" value={name} onChange={setName} placeholder="Full name" />
        <Field
          label="Work email"
          value={email}
          onChange={setEmail}
          placeholder="name@bank.com"
          type="email"
        />
        <Field
          className={cn(layout === "wide" ? "lg:col-span-2" : "sm:col-span-2")}
          label="Organization"
          value={org}
          onChange={setOrg}
          placeholder="Bank / team"
        />
      </div>

      <label className="grid gap-2">
        <span className="label text-[0.65rem] text-neutral-700">Message</span>
        <textarea
          className="min-h-32 w-full resize-none rounded-3xl border hairline bg-[color-mix(in_oklab,var(--ink)_7%,transparent)] px-4 py-3 text-sm text-[color:var(--ink)] placeholder:text-[color:color-mix(in_oklab,var(--ink)_45%,transparent)] outline-none focus:bg-[color-mix(in_oklab,var(--ink)_5%,transparent)] focus-visible:shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--ink)_35%,transparent)]"
          value={message}
          placeholder="What are you evaluating? What data sources and reports matter?"
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      {/* Honeypot */}
      <label className="hidden">
        Website
        <input value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          className="h-12 px-8 text-[0.95rem] shadow-none hover:translate-y-0 active:translate-y-0"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending" : status === "sent" ? "Sent" : "Send"}
        </Button>
        <a
          className="caps text-xs text-neutral-700 underline decoration-black/20 hover:decoration-black/50"
          href={mailto}
        >
          Or email manually
        </a>
        {status === "error" ? (
          <span className="text-xs text-neutral-700">
            {error ?? "Failed to send"} — try “Or email manually”.
          </span>
        ) : null}
        {status === "sent" ? (
          <span className="text-xs text-neutral-700">We’ll reply within 1 business day.</span>
        ) : null}
      </div>
    </form>
  );
}
