// Cloudflare Pages Function: POST /api/lead
// Env vars (set in Cloudflare Pages > Settings > Variables and Secrets):
//   RESEND_API_KEY  - Resend API key (secret)
//   LEAD_TO_EMAIL   - inbox that receives lead alerts
//   LEAD_FROM_EMAIL - optional verified sender, e.g. "Grand Strand Septic Quotes <leads@yourdomain.com>"
//                     defaults to Resend's onboarding sender (only delivers to the Resend account owner's email)

interface Env {
  RESEND_API_KEY?: string;
  LEAD_TO_EMAIL?: string;
  LEAD_FROM_EMAIL?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "");
const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  let data: Record<string, unknown> = {};
  try {
    const ct = request.headers.get("content-type") || "";
    if (ct.includes("application/json")) data = await request.json();
    else {
      const fd = await request.formData();
      fd.forEach((v, k) => { data[k] = typeof v === "string" ? v : ""; });
    }
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success, send nothing.
  if (clean(data.company, 200)) return json({ ok: true });

  const lead = {
    name: clean(data.name, 100),
    phone: clean(data.phone, 30),
    email: clean(data.email, 150),
    town: clean(data.town, 80),
    service: clean(data.service, 80),
    urgency: clean(data.urgency, 60),
    notes: clean(data.notes, 1500),
  };

  if (!lead.name || !lead.phone || !lead.email) return json({ ok: false, error: "Please provide your name, phone, and email." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return json({ ok: false, error: "Please enter a valid email address." }, 400);
  if (lead.phone.replace(/\D/g, "").length < 7) return json({ ok: false, error: "Please enter a valid phone number." }, 400);

  if (!env.RESEND_API_KEY || !env.LEAD_TO_EMAIL) return json({ ok: false, error: "Lead delivery is not configured yet." }, 503);

  const rows = Object.entries(lead).map(([k, v]) => `<tr><td style="padding:4px 10px;font-weight:bold;text-transform:capitalize">${escHtml(k)}</td><td style="padding:4px 10px">${escHtml(v || "-").replace(/\n/g, "<br>")}</td></tr>`).join("");
  const text = Object.entries(lead).map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  const emergency = /emergency/i.test(lead.urgency) ? "[EMERGENCY] " : "";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.LEAD_FROM_EMAIL || "Grand Strand Septic Quotes <beth.t@example.com>",
      to: env.LEAD_TO_EMAIL.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: lead.email,
      subject: `${emergency}New septic quote request: ${lead.service || "Septic service"} in ${lead.town || "Horry County"}`,
      html: `<h2>New quote request from Grand Strand Septic Quotes</h2><table>${rows}</table><p style="color:#666">Received ${new Date().toISOString()}</p>`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return json({ ok: false, error: "We couldn't send your request right now. Please try again shortly." }, 502);
  }
  return json({ ok: true });
};

export const onRequestGet = async () => json({ ok: false, error: "Method not allowed. Use POST." }, 405);
