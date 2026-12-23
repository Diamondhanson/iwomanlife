import { logGift } from "@/lib/school-tour/gift-log";

/**
 * Fapshi calls this when a payment changes status. We never trust the body:
 * the transaction is re-fetched from Fapshi with our own keys before logging.
 */
export const runtime = "nodejs";

const BASE = {
  live: "https://live.fapshi.com",
  sandbox: "https://sandbox.fapshi.com",
} as const;

const STATUS_MAP: Record<string, "Paid" | "Failed" | "Expired"> = {
  SUCCESSFUL: "Paid",
  FAILED: "Failed",
  EXPIRED: "Expired",
};

export async function POST(request: Request) {
  const clean = (v?: string) => v?.trim().replace(/^["']|["']$/g, "").trim();
  const apiUser = clean(process.env.FAPSHI_API_USER);
  const apiKey = clean(process.env.FAPSHI_API_KEY);
  const env = clean(process.env.FAPSHI_ENV) === "live" ? "live" : "sandbox";
  if (!apiUser || !apiKey) return new Response("not configured", { status: 503 });

  let body: { transId?: string };
  try {
    body = await request.json();
  } catch {
    return new Response("bad request", { status: 400 });
  }
  const transId = String(body.transId ?? "").trim();
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(transId)) {
    return new Response("bad request", { status: 400 });
  }

  try {
    const res = await fetch(`${BASE[env]}/payment-status/${transId}`, {
      headers: { apiuser: apiUser, apikey: apiKey },
      cache: "no-store",
    });
    if (!res.ok) return new Response("unverified", { status: 202 });
    const tx = (await res.json()) as {
      status?: string;
      externalId?: string;
      medium?: string;
      amount?: number;
    };
    const status = STATUS_MAP[String(tx.status ?? "").toUpperCase()];
    if (status && tx.externalId?.startsWith("tour-")) {
      await logGift({
        externalId: tx.externalId,
        status,
        transId,
        medium: tx.medium,
        total: tx.amount,
      });
    }
  } catch (err) {
    console.error("Fapshi webhook error", err);
    return new Response("error", { status: 500 });
  }
  return new Response("ok");
}
