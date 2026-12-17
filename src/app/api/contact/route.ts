import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateEnquiry, type Enquiry } from "@/lib/validation";

export const runtime = "nodejs";

const MAX_BYTES = 24_000;
// Best-effort limit per running Node process, including across both forms.
const WINDOW = 10 * 60_000;
const attempts = new Map<string, { count: number; until: number }>();
function limited(key: string) {
  const now = Date.now();
  for (const [k, v] of attempts) if (v.until <= now) attempts.delete(k);
  const entry = attempts.get(key);
  if (entry) { if (entry.count >= (key === "global" ? 100 : 5)) return true; entry.count++; return false; }
  if (attempts.size >= 5000) return true;
  attempts.set(key, { count: 1, until: now + WINDOW });
  return false;
}
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "600" } : {}) } });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin) {
    try { if (new URL(origin).host !== host) return fail("Invalid request origin.", 403); }
    catch { return fail("Invalid request origin.", 403); }
  }
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return fail("Expected JSON.", 415);
  if (Number(req.headers.get("content-length")) > MAX_BYTES) return fail("Message is too large.", 413);
  let body: Partial<Enquiry>;
  try {
    const reader = req.body?.getReader();
    if (!reader) return fail("Invalid request.", 400);
    const decoder = new TextDecoder();
    let raw = "", bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) { await reader.cancel(); return fail("Message is too large.", 413); }
      raw += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(raw + decoder.decode());
  } catch { return fail("Invalid request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body) || !["contact", "collaborate"].includes(body.kind ?? "") || Object.values(body).some(v => typeof v !== "string")) return fail("Invalid enquiry.", 400);
  if (body.website) return NextResponse.json({ ok: true });
  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors, error: "Please check the highlighted fields." }, { status: 422 });
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_EMAIL?.trim() || user;
  const port = Number(process.env.SMTP_PORT || 465);
  if (!user || !pass || !recipient || ![465, 587].includes(port)) return fail("Our form isn't connected yet. Please try again later.", 503);
  // Email-keyed throttling avoids trusting spoofable proxy headers. Not a substitute for edge spam protection.
  if (limited("global") || limited(body.email!.trim().toLowerCase())) return fail("Too many enquiries. Please try again in 10 minutes.", 429);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port, secure: port === 465, requireTLS: port === 587,
    auth: { user, pass }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    disableFileAccess: true, disableUrlAccess: true,
  });
  const collaboration = body.kind === "collaborate";
  try {
    const result = await transporter.sendMail({
      from: { name: "Saltsnap Website", address: user },
      to: recipient,
      replyTo: { address: body.email!.trim(), name: body.name!.trim().replace(/[\r\n]/g, " ") },
      subject: collaboration ? "New Saltsnap collaboration enquiry" : "New Saltsnap contact enquiry",
      text: [
        `New ${collaboration ? "collaboration" : "contact"} enquiry from Saltsnap website`,
        "", `Name: ${body.name!.trim()}`, `Email: ${body.email!.trim()}`,
        `Phone: ${body.phone?.trim() || "Not provided"}`, `Company / brand: ${body.company?.trim() || "Not provided"}`,
        ...(collaboration ? [`Service: ${body.service || "Not provided"}`, `Budget: ${body.budget || "Not provided"}`] : []),
        `Received (UTC): ${new Date().toISOString()}`, "", "Message:", body.message!.trim(),
      ].join("\n"),
    });
    if (!result.accepted.length) throw new Error("SMTP recipient not accepted");
    return NextResponse.json({ ok: true });
  } catch (err) {
    const code = (err as { code?: string })?.code;
    console.error("Contact SMTP delivery failed", code || "SMTP_ERROR");
    return fail("We couldn't send your message right now. Please try again later.", 502);
  }
}
