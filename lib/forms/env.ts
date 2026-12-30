/** Values pasted into dashboards often carry stray spaces or quotes. */
export const clean = (v?: string) =>
  v?.trim().replace(/^["']|["']$/g, "").trim();

export const SITE_URL = (
  clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://www.iwomanlife.com"
).replace(/\/$/, "");

/** Where owner notifications go. */
export const OWNER_EMAIL = clean(process.env.OWNER_EMAIL) ?? "angappou@gmail.com";

/** Sender. The domain must be verified in Resend. */
export const EMAIL_FROM =
  clean(process.env.EMAIL_FROM) ?? "Intentional Woman <hello@iwomanlife.com>";
