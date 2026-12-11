import { NextResponse } from "next/server";
import { profile } from "@/constants";

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Email is not configured" }, { status: 503 });

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clip(data.website, 200)) return NextResponse.json({ ok: true });

  const name = clip(data.name, 100);
  const email = clip(data.email, 200);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter your name and a valid email" }, { status: 400 });
  }

  const need = clip(data.need, 200);
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Need: ${need}`,
    `Tools: ${clip(data.tools, 500) || "-"}`,
    `Timeline: ${clip(data.timeline, 100)}`,
    `Budget: ${clip(data.budget, 100) || "Not sure"}`,
    "",
    clip(data.details, 5000),
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || profile.email],
      reply_to: email,
      subject: `Project inquiry: ${need || name}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Could not send right now" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
