import { upsertGift } from "@/lib/forms/db";
import { logGift } from "@/lib/school-tour/gift-log";
import { MAX_GIFT, MIN_GIFT, withFee } from "@/lib/school-tour/tour-data";

/**
 * Creates a Fapshi hosted-checkout link for a School Tour gift.
 * Secrets stay on the server: FAPSHI_API_USER, FAPSHI_API_KEY, FAPSHI_ENV ("sandbox" | "live").
 */
export const runtime = "nodejs";

const BASE = {
  live: "https://live.fapshi.com",
  sandbox: "https://sandbox.fapshi.com",
} as const;

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // Trim: values pasted into dashboards often carry a stray space, newline or quotes.
  const clean = (v?: string) => v?.trim().replace(/^["']|["']$/g, "").trim();
  const apiUser = clean(process.env.FAPSHI_API_USER);
  const apiKey = clean(process.env.FAPSHI_API_KEY);
  if (!apiUser || !apiKey) {
    return json(
      { error: "Online giving is not switched on yet. Please contact us to give." },
      503,
    );
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const amount = Number(input.amount);
  const name = String(input.name ?? "").trim().slice(0, 100);
  const email = String(input.email ?? "").trim().slice(0, 150);
  const label = String(input.label ?? "Gift").trim().slice(0, 80);

  if (!Number.isInteger(amount) || amount < MIN_GIFT || amount > MAX_GIFT) {
    return json({ error: "Please enter a valid amount." }, 400);
  }
  if (!name) return json({ error: "Please enter your name." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }

  // The payer covers Fapshi's fee, so the full gift reaches the tour.
  const { total, fee } = withFee(amount);

  const origin = new URL(request.url).origin;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? origin;
  const env = clean(process.env.FAPSHI_ENV) === "live" ? "live" : "sandbox";

  const externalId = `tour-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  try {
    const res = await fetch(`${BASE[env]}/initiate-pay`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apiuser: apiUser,
        apikey: apiKey,
      },
      body: JSON.stringify({
        amount: total,
        email,
        redirectUrl: `${siteUrl.replace(/\/$/, "")}/school-tour/thank-you`,
        message: `Intentional Girl School Tour: ${label} FCFA ${amount} + fee FCFA ${fee} (${name})`,
        externalId,
      }),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as {
      link?: string;
      message?: string;
    };
    if (!res.ok || !data.link) {
      console.error("Fapshi initiate-pay failed", res.status, data.message);
      return json(
        { error: "We could not start the payment. Please try again or contact us." },
        502,
      );
    }
    await Promise.all([
      logGift({
        externalId,
        status: "Started",
        name,
        email,
        gift: label,
        amount,
        fee,
        total,
      }),
      upsertGift({
        external_id: externalId,
        status: "Started",
        name,
        email,
        gift: label,
        amount,
        fee,
        total,
      }),
    ]);
    return json({ link: data.link, total, fee });
  } catch (err) {
    console.error("Fapshi request error", err);
    return json({ error: "Payment service unreachable. Please try again." }, 502);
  }
}
