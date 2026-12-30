import { saveSubmission } from "@/lib/forms/db";
import { sendEmail } from "@/lib/forms/email";
import { OWNER_EMAIL } from "@/lib/forms/env";
import {
  confirmationEmail,
  ownerEmail,
  type FormKind,
} from "@/lib/forms/templates";

/**
 * Receives the contact, programme-registration and support-access forms.
 * Saves the submission (Supabase) and sends two emails (Resend):
 * a branded confirmation to the visitor and a notification to the owner.
 */
export const runtime = "nodejs";

const KINDS: FormKind[] = ["contact", "programme", "support"];

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (str(input.website, 50)) return json({ ok: true });

  const kind = input.kind as FormKind;
  if (!KINDS.includes(kind)) return json({ error: "Invalid request." }, 400);

  const name = str(input.name, 120);
  const email = str(input.email, 160);
  const phone = str(input.phone, 40) || undefined;
  const subject = str(input.subject, 160) || undefined;
  const message = str(input.message, 4000) || undefined;
  const data =
    input.data && typeof input.data === "object" && !Array.isArray(input.data)
      ? (input.data as Record<string, unknown>)
      : {};

  if (!name) return json({ error: "Please enter your name." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }

  // Human-readable extras shown in the emails.
  const extra: [string, string | undefined][] = Object.entries(data)
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => [
      k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
      String(v).slice(0, 300),
    ]);

  const f = { kind, name, email, phone, subject, message, extra };
  const toVisitor = confirmationEmail(f);
  const toOwner = ownerEmail(f);

  const [saved, sentVisitor, sentOwner] = await Promise.all([
    saveSubmission({ kind, name, email, phone, subject, message, data }),
    sendEmail({ to: email, ...toVisitor, replyTo: OWNER_EMAIL }),
    sendEmail({ to: OWNER_EMAIL, ...toOwner, replyTo: email }),
  ]);

  // Only tell the visitor "success" if we kept their details somewhere.
  if (!saved && !sentOwner) {
    return json(
      { error: "We could not send your message right now. Please try again or email us." },
      503,
    );
  }
  return json({ ok: true, confirmationSent: sentVisitor });
}
