import { sendMail, smtpConfigured } from "@/lib/mailer";

const LIMITS = { name: 120, email: 200, phone: 40, service: 80, message: 5000, page: 300 } as const;
type Field = keyof typeof LIMITS;

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Best-effort flood protection per server instance: 5 enquiries per IP per 10 minutes.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

/** Receives the contact / proposal form and emails it to the agency inbox over SMTP. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const data = {} as Record<Field, string>;
  for (const key of Object.keys(LIMITS) as Field[]) {
    const v = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    if (v.length > LIMITS[key]) return Response.json({ ok: false, error: "invalid" }, { status: 400 });
    data[key] = v;
  }
  if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  if (!smtpConfigured()) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "-"],
    ["Service", data.service || "-"],
    ["Text message consent", body.smsConsent === "yes" ? "Yes" : "No"],
    ["Sent from", data.page || "-"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${data.message}`;
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    await sendMail({ subject: `New enquiry: ${data.service || "Website"} - ${data.name}`, text, html, replyTo: data.email });
  } catch (err) {
    console.error("Enquiry email failed", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
