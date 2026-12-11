import { NextResponse } from "next/server";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// TODO(owner): connect a delivery channel (email provider / CRM). Until then
// submissions are validated and logged server-side only.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (!name || !emailRe.test(email) || message.length < 5 || message.length > 5000)
    return NextResponse.json({ error: "Please check your name, email and message." }, { status: 422 });
  console.info("[proposal]", { name, email, company: body.company, interest: body.interest, message });
  return NextResponse.json({ ok: true });
}
