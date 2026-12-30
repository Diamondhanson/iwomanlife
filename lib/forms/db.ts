import { clean } from "./env";

/**
 * Minimal Supabase REST client for server-side writes.
 * Uses the service role key (server only, never sent to the browser).
 */
function config() {
  const url = clean(process.env.NEXT_PUBLIC_SUPABASE_URL)?.replace(/\/$/, "");
  const key = clean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  return url && key ? { url, key } : null;
}

async function rest(path: string, init: RequestInit & { prefer?: string }) {
  const c = config();
  if (!c) return null;
  try {
    const res = await fetch(`${c.url}/rest/v1/${path}`, {
      ...init,
      headers: {
        apikey: c.key,
        Authorization: `Bearer ${c.key}`,
        "Content-Type": "application/json",
        Prefer: init.prefer ?? "return=minimal",
        ...(init.headers ?? {}),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Supabase failed", path, res.status, await res.text().catch(() => ""));
      return null;
    }
    return res;
  } catch (err) {
    console.error("Supabase error", err);
    return null;
  }
}

export type SubmissionRow = {
  kind: "contact" | "programme" | "support";
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message?: string;
  data?: Record<string, unknown>;
};

export async function saveSubmission(row: SubmissionRow): Promise<boolean> {
  const res = await rest("form_submissions", {
    method: "POST",
    body: JSON.stringify({ ...row, data: row.data ?? {} }),
  });
  return res !== null;
}

export type GiftRow = {
  external_id: string;
  status: string;
  name?: string;
  email?: string;
  gift?: string;
  amount?: number;
  fee?: number;
  total?: number;
  trans_id?: string;
  medium?: string;
  paid_at?: string;
};

/** Insert or update a gift by its external id. */
export async function upsertGift(row: GiftRow): Promise<boolean> {
  const body: Record<string, unknown> = { ...row, updated_at: new Date().toISOString() };
  for (const k of Object.keys(body)) if (body[k] === undefined) delete body[k];
  const res = await rest("gifts?on_conflict=external_id", {
    method: "POST",
    body: JSON.stringify(body),
    prefer: "resolution=merge-duplicates,return=minimal",
  });
  return res !== null;
}

export async function getGift(externalId: string): Promise<GiftRow | null> {
  const res = await rest(
    `gifts?external_id=eq.${encodeURIComponent(externalId)}&select=*&limit=1`,
    { method: "GET", prefer: "return=representation" },
  );
  if (!res) return null;
  const rows = (await res.json().catch(() => [])) as GiftRow[];
  return rows[0] ?? null;
}

export type MemberRow = {
  first_name: string;
  last_name: string;
  email: string;
  whatsapp?: string;
  country: string;
  city: string;
  age_range?: string;
  professional_status?: string;
  interests: string[];
  engagement: string[];
  preferred_language: string;
  source?: string;
  form_language?: string;
  consent_email: boolean;
  consent_whatsapp: boolean;
  consented_at: string;
};

/** Inserts a member. Duplicate emails (case-insensitive) are rejected by a unique index. */
export async function insertMember(
  row: MemberRow,
): Promise<{ status: "ok"; memberId: string } | { status: "duplicate" } | { status: "error" }> {
  const c = config();
  if (!c) return { status: "error" };
  try {
    const res = await fetch(`${c.url}/rest/v1/members?select=member_id`, {
      method: "POST",
      headers: {
        apikey: c.key,
        Authorization: `Bearer ${c.key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(row),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 409) return { status: "duplicate" };
    if (!res.ok) {
      console.error("Supabase member insert failed", res.status, await res.text().catch(() => ""));
      return { status: "error" };
    }
    const rows = (await res.json().catch(() => [])) as { member_id: string }[];
    return { status: "ok", memberId: rows[0]?.member_id ?? "" };
  } catch (err) {
    console.error("Supabase member error", err);
    return { status: "error" };
  }
}

export async function markWelcomeSent(memberId: string): Promise<void> {
  await rest(`members?member_id=eq.${encodeURIComponent(memberId)}`, {
    method: "PATCH",
    body: JSON.stringify({ welcome_email_sent: true }),
  });
}
