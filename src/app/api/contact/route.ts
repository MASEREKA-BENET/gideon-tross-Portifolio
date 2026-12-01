import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  const fields = body as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const subject = typeof fields.subject === "string" ? fields.subject.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  if (typeof fields.company === "string" && fields.company.trim()) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  if (name.length < 2 || name.length > 80 || !emailPattern.test(email) || email.length > 254 || subject.length < 3 || subject.length > 120 || message.length < 10 || message.length > 4000) {
    return NextResponse.json({ error: "Check the form fields and make sure each one is complete." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) return NextResponse.json({ error: "Message delivery is not configured yet. Please contact Gideon on WhatsApp." }, { status: 503 });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
    if (!response.ok) return NextResponse.json({ error: "The email service could not deliver your message. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "The email service is unavailable. Please try again later." }, { status: 502 });
  }
}
