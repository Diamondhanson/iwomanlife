import { SITE_URL } from "./env";

const PURPLE = "#4b246a";
const GOLD = "#fdc300";
const MIST = "#f6f1fa";
const PARCH = "#faf6f0";

export const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

type Rendered = { subject: string; html: string; text: string };

/** Shared branded shell: purple header, gold rule, parchment body. */
function shell(opts: {
  preheader: string;
  eyebrow: string;
  title: string;
  body: string;
  cta?: { label: string; href: string };
}) {
  const cta = opts.cta
    ? `<tr><td style="padding:8px 40px 36px;" align="left">
        <a href="${esc(opts.cta.href)}" style="display:inline-block;background:${GOLD};color:${PURPLE};font-family:Arial,Helvetica,sans-serif;font-weight:800;font-size:13px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;padding:14px 28px;border-radius:4px;">${esc(opts.cta.label)} &rarr;</a>
      </td></tr>`
    : "";
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(opts.title)}</title></head>
<body style="margin:0;padding:0;background:${PARCH};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PARCH};padding:28px 12px;">
<tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e9dff1;">
  <tr><td style="background:${PURPLE};padding:30px 40px 26px;" align="left">
    <img src="${SITE_URL}/images/iwoman-logo.jpeg" alt="Intentional Woman" height="52" style="display:block;height:52px;width:auto;border:0;border-radius:6px;margin-bottom:18px;">
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${GOLD};">${esc(opts.eyebrow)}</div>
  </td></tr>
  <tr><td style="background:${GOLD};height:4px;line-height:4px;font-size:0;">&nbsp;</td></tr>
  <tr><td style="padding:36px 40px 8px;font-family:Georgia,'Times New Roman',serif;">
    <h1 style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.25;color:${PURPLE};font-weight:700;">${esc(opts.title)}</h1>
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:#3b2a4a;">${opts.body}</div>
  </td></tr>
  ${cta}
  <tr><td style="background:${MIST};padding:22px 40px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${PURPLE};">
    <strong>Intentional Woman</strong><br>
    Empowering women to live with purpose.<br>
    <a href="${SITE_URL}" style="color:${PURPLE};">iwomanlife.com</a> &nbsp;·&nbsp; +237 697 506 008 &nbsp;·&nbsp; +237 679 263 388
  </td></tr>
</table>
<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#8a7a99;padding:16px;">You are receiving this because you contacted Intentional Woman. Just reply to this email if you need anything.</div>
</td></tr></table></body></html>`;
}

const p = (s: string) => `<p style="margin:0 0 16px;">${s}</p>`;

function detailsTable(rows: [string, string | undefined][]) {
  const body = rows
    .filter(([, v]) => v && String(v).trim())
    .map(
      ([k, v]) => `<tr>
        <td style="padding:10px 14px;border-bottom:1px solid #eadff3;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#7a5c93;width:34%;vertical-align:top;">${esc(k)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #eadff3;font-size:15px;color:${PURPLE};vertical-align:top;">${nl2br(String(v))}</td>
      </tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${MIST};border-radius:8px;margin:6px 0 22px;">${body}</table>`;
}

const textRows = (rows: [string, string | undefined][]) =>
  rows
    .filter(([, v]) => v && String(v).trim())
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

export type FormKind = "contact" | "programme" | "support";

export type FormEmailInput = {
  kind: FormKind;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message?: string;
  /** Human-readable extra fields, in display order. */
  extra?: [string, string | undefined][];
};

const KIND_LABEL: Record<FormKind, string> = {
  contact: "Contact message",
  programme: "Programme registration",
  support: "Support request",
};

/** Confirmation sent to the person who filled the form. */
export function confirmationEmail(f: FormEmailInput): Rendered {
  const first = f.name.trim().split(/\s+/)[0] || "friend";
  const copy: Record<FormKind, { subject: string; eyebrow: string; title: string; lead: string; next: string }> = {
    contact: {
      subject: "We got your message, welcome to Intentional Woman",
      eyebrow: "Message received",
      title: `Welcome, ${first}. We have your message.`,
      lead: "Thank you for reaching out and for joining the Intentional Woman community. Your message is in safe hands.",
      next: "A member of our team will read it and reply personally, usually within 2 working days.",
    },
    programme: {
      subject: "You are registered, welcome to Intentional Woman",
      eyebrow: "Registration received",
      title: `You are in, ${first}.`,
      lead: "Thank you for registering. We are delighted to have you join us.",
      next: "Our programmes team will be in touch shortly with the next steps and everything you need to get started.",
    },
    support: {
      subject: "Thank you for supporting Intentional Woman",
      eyebrow: "Support request received",
      title: `Thank you, ${first}.`,
      lead: "Your generosity helps women and girls walk in purpose. We have received your support request.",
      next: "Our team will contact you shortly to confirm the details and share how to complete your contribution.",
    },
  };
  const c = copy[f.kind];
  const rows: [string, string | undefined][] = [
    ...(f.extra ?? []),
    ["Subject", f.subject],
    ["Your message", f.message],
  ];
  const body =
    p(`Dear ${esc(first)},`) +
    p(esc(c.lead)) +
    p(esc(c.next)) +
    (rows.some(([, v]) => v)
      ? `<p style="margin:18px 0 6px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#7a5c93;">What we received</p>${detailsTable(rows)}`
      : "") +
    p("With gratitude,<br><strong>The Intentional Woman team</strong>");
  return {
    subject: c.subject,
    html: shell({
      preheader: c.lead,
      eyebrow: c.eyebrow,
      title: c.title,
      body,
      cta: { label: "Visit our website", href: SITE_URL },
    }),
    text: `Dear ${first},\n\n${c.lead}\n\n${c.next}\n\n${textRows(rows)}\n\nWith gratitude,\nThe Intentional Woman team\n${SITE_URL}`,
  };
}

/** Notification sent to the owner for every submission. */
export function ownerEmail(f: FormEmailInput): Rendered {
  const rows: [string, string | undefined][] = [
    ["Type", KIND_LABEL[f.kind]],
    ["Name", f.name],
    ["Email", f.email],
    ["Phone", f.phone],
    ...(f.extra ?? []),
    ["Subject", f.subject],
    ["Message", f.message],
  ];
  const body =
    p(`<strong>${esc(f.name)}</strong> just submitted the ${esc(KIND_LABEL[f.kind].toLowerCase())} form on the website.`) +
    detailsTable(rows) +
    p(`Reply to this email to answer ${esc(f.name)} directly.`);
  return {
    subject: `New ${KIND_LABEL[f.kind].toLowerCase()} from ${f.name}`,
    html: shell({
      preheader: `${f.name} (${f.email}) submitted the ${KIND_LABEL[f.kind].toLowerCase()} form.`,
      eyebrow: "New submission",
      title: KIND_LABEL[f.kind],
      body,
    }),
    text: `New ${KIND_LABEL[f.kind].toLowerCase()}\n\n${textRows(rows)}`,
  };
}

export type GiftEmailInput = {
  name?: string;
  email?: string;
  gift?: string;
  amount?: number;
  total?: number;
  transId?: string;
  medium?: string;
};

const fcfa = (n?: number) => (n == null ? undefined : `FCFA ${n.toLocaleString("en-US")}`);

/** Thank-you sent to a donor once Fapshi confirms the payment. */
export function giftThanksEmail(g: GiftEmailInput): Rendered {
  const first = (g.name ?? "").trim().split(/\s+/)[0] || "friend";
  const rows: [string, string | undefined][] = [
    ["Gift", g.gift],
    ["Amount", fcfa(g.amount)],
    ["Total paid", fcfa(g.total)],
    ["Reference", g.transId],
  ];
  const body =
    p(`Dear ${esc(first)},`) +
    p("Your gift to the <strong>Intentional Girl School Tour</strong> has been received. Because of you, girls in Douala, Buea and Yaoundé will be seen, heard and equipped to step into their purpose.") +
    detailsTable(rows) +
    p("We will keep you updated as the tour comes to life in February 2027. If you gave as a partner, we will follow up with a partnership letter.") +
    p("With deep gratitude,<br><strong>The Intentional Woman team</strong>");
  return {
    subject: "Thank you for your gift to the Intentional Girl School Tour",
    html: shell({
      preheader: "Your gift has been received. Thank you for investing in girls.",
      eyebrow: "Gift received",
      title: `Thank you, ${first}.`,
      body,
      cta: { label: "See the School Tour", href: `${SITE_URL}/school-tour` },
    }),
    text: `Dear ${first},\n\nYour gift to the Intentional Girl School Tour has been received. Thank you.\n\n${textRows(rows)}\n\nWith deep gratitude,\nThe Intentional Woman team\n${SITE_URL}/school-tour`,
  };
}

/** Alert to the owner when a gift is paid. */
export function giftOwnerEmail(g: GiftEmailInput): Rendered {
  const rows: [string, string | undefined][] = [
    ["Donor", g.name],
    ["Email", g.email],
    ["Gift", g.gift],
    ["Amount", fcfa(g.amount)],
    ["Total paid", fcfa(g.total)],
    ["Method", g.medium],
    ["Fapshi reference", g.transId],
  ];
  return {
    subject: `New gift: ${fcfa(g.amount) ?? "payment"} from ${g.name ?? "a donor"}`,
    html: shell({
      preheader: `${g.name ?? "A donor"} gave ${fcfa(g.amount) ?? ""} to the School Tour.`,
      eyebrow: "Gift paid",
      title: "A new gift just came in",
      body: detailsTable(rows) + p("It is also recorded in your Google Sheet and database."),
    }),
    text: `New gift\n\n${textRows(rows)}`,
  };
}
