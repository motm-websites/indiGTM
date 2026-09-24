import { NextResponse } from "next/server";
import { Resend } from "resend";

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

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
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
