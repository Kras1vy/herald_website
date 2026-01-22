function isValidEmail(value: string) {
  // Simple, pragmatic check (we still validate server-side + rely on provider).
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as null | {
    name?: string;
    email?: string;
    org?: string;
    message?: string;
    // Honeypot
    website?: string;
  };

  if (!body) return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });

  // Honeypot: if filled -> treat as spam
  if (body.website?.trim()) return Response.json({ ok: true }, { status: 200 });

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const org = (body.org ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || !email || !message) {
    return Response.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return Response.json({ ok: false, error: "Invalid email" }, { status: 400 });
  }
  if (name.length > 120 || email.length > 254 || org.length > 160 || message.length > 4000) {
    return Response.json({ ok: false, error: "Input too long" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  if (!apiKey || !to) {
    // Form still works visually, but we don't send without server config.
    return Response.json({ ok: false, error: "Email provider not configured" }, { status: 503 });
  }

  const from = process.env.CONTACT_FROM_EMAIL ?? "Herald <onboarding@resend.dev>";

  const subject = `Herald inbound — ${name}${org ? ` (${org})` : ""}`;
  const text = `Name: ${name}\nEmail: ${email}\nOrg: ${org || "-"}\n\n${message}\n`;
  const html = `
    <div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; line-height: 1.55">
      <h2 style="margin:0 0 12px 0">Herald inbound</h2>
      <p style="margin:0 0 4px 0"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 4px 0"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:0 0 12px 0"><strong>Org:</strong> ${escapeHtml(org || "-")}</p>
      <pre style="white-space: pre-wrap; background: #f6f6f6; padding: 12px; border-radius: 10px; margin: 0">${escapeHtml(
        message,
      )}</pre>
    </div>
  `.trim();

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text,
      html,
      reply_to: email,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    return Response.json(
      { ok: false, error: "Failed to send", detail: errText.slice(0, 500) },
      { status: 502 },
    );
  }

  return Response.json({ ok: true }, { status: 200 });
}
