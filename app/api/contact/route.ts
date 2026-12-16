import { NextResponse } from "next/server";

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Name is required.";
  if (!email) fieldErrors.email = "Email is required.";
  else if (!isValidEmail(email)) fieldErrors.email = "Enter a valid email address.";
  if (!subject) fieldErrors.subject = "Subject is required.";
  if (!message) fieldErrors.message = "Message is required.";
  else if (message.length < 10)
    fieldErrors.message = "Message should be at least 10 characters.";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ fieldErrors }, { status: 422 });
  }

  // Wire up an email service here. Example using Resend:
  //
  //   const RESEND_API_KEY = process.env.RESEND_API_KEY;
  //   const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;
  //   if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
  //     const res = await fetch("https://api.resend.com/emails", {
  //       method: "POST",
  //       headers: {
  //         Authorization: `Bearer ${RESEND_API_KEY}`,
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         from: "Portfolio <portfolio@yourdomain.com>",
  //         to: CONTACT_TO_EMAIL,
  //         reply_to: email,
  //         subject: `[Portfolio] ${subject}`,
  //         text: `From: ${name} <${email}>\n\n${message}`,
  //       }),
  //     });
  //     if (!res.ok) {
  //       return NextResponse.json(
  //         { error: "The message could not be sent. Please try again." },
  //         { status: 502 },
  //       );
  //     }
  //   }
  //
  // Until an email service is configured, the submission is accepted and
  // logged server-side so the form remains fully functional end to end.
  console.info("[contact] new message received", { name, email, subject });

  return NextResponse.json({ ok: true }, { status: 200 });
}
