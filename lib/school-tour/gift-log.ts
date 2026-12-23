/**
 * Records School Tour gifts in a Google Sheet through an Apps Script web app.
 * Env: GIFT_SHEET_URL (web app URL) and GIFT_SHEET_SECRET (shared secret).
 * Logging is best-effort: it never blocks or breaks a payment.
 */
export type GiftLogEntry = {
  externalId: string;
  status: "Started" | "Paid" | "Failed" | "Expired";
  name?: string;
  email?: string;
  gift?: string;
  amount?: number;
  fee?: number;
  total?: number;
  transId?: string;
  medium?: string;
};

export async function logGift(entry: GiftLogEntry): Promise<void> {
  const clean = (v?: string) => v?.trim().replace(/^["']|["']$/g, "").trim();
  const url = clean(process.env.GIFT_SHEET_URL);
  const secret = clean(process.env.GIFT_SHEET_SECRET);
  if (!url || !secret) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, ...entry }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
  } catch (err) {
    console.error("Gift log failed", err);
  }
}
