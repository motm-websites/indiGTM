import { NextResponse, after } from "next/server";
import { Resend } from "resend";
import { forwardLeadToCrm } from "@/lib/crm";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?(?:[\s().-]*\d){7,15}[\s().-]*$/;

type ContactPayload = {
  name: string;
  company: string;
  country: string;
  email: string;
  phone: string;
  industry: string;
  intent: string;
};

// Hidden honeypot field in LeadForm. Humans never see or fill it; naive bots fill every input.
const HONEYPOT_FIELD = "_gotcha";

// Per-IP rate limit (in-memory, per server process): generous for real visitors, blocks floods.
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const submissionsByIp = new Map<string, number[]>();

function getClientIp(request: Request) {
  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null;
  // A loopback address means the proxy didn't pass the visitor's IP through.
  if (!ip || ip === "::1" || /^(::ffff:)?127\./.test(ip)) return null;
  return ip;
}

function isRateLimited(ip: string | null) {
  // Without a real client IP every visitor would share one bucket, so don't limit at all.
  if (!ip) return false;
  const now = Date.now();
  if (submissionsByIp.size > 10_000) {
    for (const [key, times] of submissionsByIp) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) submissionsByIp.delete(key);
    }
  }
  const recent = (submissionsByIp.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    submissionsByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissionsByIp.set(ip, recent);
  return false;
}

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  if (isRateLimited(getClientIp(request))) {
    console.warn("Contact form rate limit exceeded; submission rejected");
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }

  let body: Partial<ContactPayload> & { [HONEYPOT_FIELD]?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (asString(body?.[HONEYPOT_FIELD])) {
    console.warn("Contact form honeypot triggered; submission dropped");
    // Look successful so the bot has no signal to adapt to.
    return NextResponse.json({ success: true });
  }

  const { name, company, country, email, phone, industry, intent } = body;

  if (!name?.trim() || !company?.trim() || !country?.trim() || !industry?.trim() || !intent?.trim()) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }
  if (!phone?.trim() || !PHONE_REGEX.test(phone.trim())) {
    return NextResponse.json({ error: "A valid phone number is required." }, { status: 400 });
  }

  // Additional CRM delivery: runs after the response is sent, never throws, and never
  // changes the visitor's response or the email below. Values are forwarded as received;
  // fields the CRM has no slot for go in `message`, labelled as in the email body.
  const crmLead = {
    name: asString(name),
    email: asString(email),
    phone: asString(phone),
    company: asString(company),
    message: [
      `Country: ${asString(country)}`,
      `Industry: ${asString(industry)}`,
      `Looking to do: ${asString(intent)}`,
    ].join("\n"),
  };
  after(() => forwardLeadToCrm(crmLead));

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@motm.tech";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "IndiGTM Website <onboarding@resend.dev>";

  const resend = new Resend(apiKey);

  const fields: [string, string][] = [
    ["Name", name],
    ["Company", company],
    ["Country", country],
    ["Email", email],
    ["Phone", phone.trim()],
    ["Industry", industry],
    ["Looking to do", intent],
  ];

  const html = `
    <h2>New lead from indigtm.com</h2>
    <table cellpadding="6" cellspacing="0">
      ${fields.map(([label, value]) => `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value)}</td></tr>`).join("")}
    </table>
  `;
  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n");

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `New IndiGTM lead: ${company}`,
      html,
      text,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send message." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
