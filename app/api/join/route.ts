import { insertMember, markWelcomeSent } from "@/lib/forms/db";
import { sendEmail } from "@/lib/forms/email";
import { OWNER_EMAIL } from "@/lib/forms/env";
import { newMemberOwnerEmail, welcomeEmail } from "@/lib/forms/templates";
import { COUNTRIES, countryName } from "@/lib/join/countries";
import {
  AGE_RANGES,
  ENGAGEMENT,
  INTERESTS,
  KEYS,
  LANGUAGES,
  SEASONS,
  SOURCES,
  enLabel,
} from "@/lib/join/content";

/**
 * Community registration. Saves the member (unique by email, with a generated
 * member ID), emails the owner, and sends the founder's welcome email to
 * members who agreed to receive emails.
 */
export const runtime = "nodejs";

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const pick = (v: unknown, allowed: string[]) =>
  typeof v === "string" && allowed.includes(v) ? v : undefined;
const pickMany = (v: unknown, allowed: string[]) =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && allowed.includes(x)))] : [];

export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  if (str(b.website, 50)) return json({ ok: true }); // honeypot

  const firstName = str(b.firstName, 80);
  const lastName = str(b.lastName, 80);
  const email = str(b.email, 160).toLowerCase();
  const city = str(b.city, 100);
  const countryCode = str(b.country, 2).toUpperCase();
  const interests = pickMany(b.interests, KEYS.interests);
  const language = pick(b.language, KEYS.language);

  if (!firstName || !lastName || !city) return json({ error: "Please complete the required fields." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Please enter a valid email address." }, 400);
  if (!COUNTRIES.some((c) => c.code === countryCode)) return json({ error: "Please choose your country." }, 400);
  if (interests.length === 0 || !language) return json({ error: "Please complete the required fields." }, 400);
  if (b.consentEmail !== true) return json({ error: "Please agree to receive emails to join." }, 400);

  const whatsapp = str(b.whatsapp, 30).replace(/[^\d+ ]/g, "") || undefined;
  const age = pick(b.age, KEYS.age);
  const season = pick(b.season, KEYS.season);
  const engagement = pickMany(b.engagement, KEYS.engagement);
  const source = pick(b.source, KEYS.source);
  const formLanguage = b.formLanguage === "fr" ? "fr" : "en";
  const consentWhatsapp = b.consentWhatsapp === true;
  const country = countryName(countryCode, "en");

  const result = await insertMember({
    first_name: firstName,
    last_name: lastName,
    email,
    whatsapp,
    country,
    city,
    age_range: age,
    professional_status: season,
    interests,
    engagement,
    preferred_language: language,
    source,
    form_language: formLanguage,
    consent_email: true,
    consent_whatsapp: consentWhatsapp,
    consented_at: new Date().toISOString(),
  });

  if (result.status === "duplicate") return json({ error: "already-registered", code: "duplicate" }, 409);
  if (result.status === "error") {
    return json({ error: "We could not complete your registration right now. Please try again shortly." }, 503);
  }

  const name = `${firstName} ${lastName}`;
  const list = (opts: typeof INTERESTS, keys: string[]) => keys.map((k) => enLabel(opts, k)).join(", ");

  const [welcomeSent] = await Promise.all([
    sendEmail({
      to: email,
      ...welcomeEmail(firstName, language as "en" | "fr" | "both"),
      replyTo: OWNER_EMAIL,
    }),
    sendEmail({
      to: OWNER_EMAIL,
      ...newMemberOwnerEmail({
        memberId: result.memberId,
        name,
        email,
        whatsapp,
        location: `${city}, ${country}`,
        age: age ? enLabel(AGE_RANGES, age) : undefined,
        season: season ? enLabel(SEASONS, season) : undefined,
        interests: list(INTERESTS, interests),
        engagement: list(ENGAGEMENT, engagement) || undefined,
        language: enLabel(LANGUAGES, language),
        source: source ? enLabel(SOURCES, source) : undefined,
        consentEmail: true,
        consentWhatsapp,
      }),
      replyTo: email,
    }),
  ]);
  if (welcomeSent && result.memberId) await markWelcomeSent(result.memberId);

  return json({ ok: true, memberId: result.memberId });
}
