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
  footerNote?: string;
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
  <tr><td style="background:#ffffff;padding:28px 40px 22px;" align="left">
    <img src="${SITE_URL}/images/iwoman-logo.png" alt="Intentional Woman" height="44" style="display:block;height:44px;width:auto;border:0;">
  </td></tr>
  <tr><td style="background:${PURPLE};padding:12px 40px;" align="left">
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
<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#8a7a99;padding:16px;">${esc(opts.footerNote ?? "You are receiving this because you contacted Intentional Woman. Just reply to this email if you need anything.")}</div>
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

// ---------------------------------------------------------------------------
// Community membership

const FACEBOOK = "https://www.facebook.com/share/18MJ5bnXQq/?mibextid=wwXIfr";
const INSTAGRAM = "https://www.instagram.com/iwoman.life";

type WelcomeCopy = {
  title: (n: string) => string;
  hello: (n: string) => string;
  paras: string[];
  looking: string;
  bullets: string[];
  reply: string;
  stay: string;
  website: string;
  closing: string;
  motto: string;
  signoff: string;
  ps: string;
  footer: string;
};

const WELCOME: Record<"en" | "fr", WelcomeCopy> = {
  en: {
    title: (n) => `Welcome, ${n}. You belong here.`,
    hello: (n) => `Dear ${n},`,
    paras: [
      "Welcome to the Intentional Woman Community! I’m delighted to have you here.",
      "By joining us, you have taken a meaningful step towards living more intentionally. You don’t need to have it all figured out; you simply need to be willing to grow.",
      "Our mission is to empower women to thrive by equipping them in four critical areas of development: <strong>Identity, Capability, Income and Leadership</strong>.",
    ],
    looking: "Here’s what you can look forward to:",
    bullets: [
      "Practical insights, inspiration and growth resources.",
      "Exclusive updates on our programmes, mentorship and events.",
      "Meaningful connections and opportunities within our community.",
    ],
    reply:
      "I would love to know more about you. Simply <strong>reply to this email</strong> and tell me where you are joining us from and one area of your life you are intentional about developing.",
    stay: "Stay connected with us:",
    website: "Website",
    closing: "Welcome to a community where your growth matters.",
    motto: "Live intentionally. Love intentionally. Lead gracefully.",
    signoff: "With warmth,",
    ps: "P.S. Growth is even more rewarding in good company. Invite another woman to join us!",
    footer:
      "You are receiving this because you joined the Intentional Woman community. You can unsubscribe at any time by replying “unsubscribe”.",
  },
  fr: {
    title: (n) => `Bienvenue, ${n}. Vous êtes chez vous.`,
    hello: (n) => `Chère ${n},`,
    paras: [
      "Bienvenue dans la communauté Intentional Woman ! Je suis ravie de vous compter parmi nous.",
      "En nous rejoignant, vous avez fait un pas important vers une vie plus intentionnelle. Vous n’avez pas besoin d’avoir toutes les réponses ; il vous suffit d’être prête à grandir.",
      "Notre mission est d’aider les femmes à s’épanouir en les équipant dans quatre domaines essentiels : <strong>l’Identité, la Compétence, les Revenus et le Leadership</strong>.",
    ],
    looking: "Voici ce qui vous attend :",
    bullets: [
      "Des idées pratiques, de l’inspiration et des ressources de croissance.",
      "Des nouvelles exclusives sur nos programmes, le mentorat et nos événements.",
      "Des rencontres et des opportunités enrichissantes au sein de notre communauté.",
    ],
    reply:
      "J’aimerais mieux vous connaître. <strong>Répondez simplement à cet e-mail</strong> pour me dire d’où vous nous rejoignez et un domaine de votre vie que vous souhaitez développer intentionnellement.",
    stay: "Restons en contact :",
    website: "Site web",
    closing: "Bienvenue dans une communauté où votre croissance compte.",
    motto: "Vivre intentionnellement. Aimer intentionnellement. Diriger avec grâce.",
    signoff: "Avec chaleur,",
    ps: "P.S. La croissance est encore plus belle en bonne compagnie. Invitez une autre femme à nous rejoindre !",
    footer:
      "Vous recevez ce message car vous avez rejoint la communauté Intentional Woman. Vous pouvez vous désinscrire à tout moment en répondant « désinscription ».",
  },
};

function welcomeBlock(c: WelcomeCopy, first: string) {
  return (
    p(esc(c.hello(first))) +
    c.paras.map((x) => p(x)).join("") +
    p(esc(c.looking)) +
    `<ul style="margin:0 0 18px;padding-left:20px;">${c.bullets
      .map((b) => `<li style="margin:0 0 8px;">${esc(b)}</li>`)
      .join("")}</ul>` +
    `<div style="background:${MIST};border-left:4px solid ${GOLD};border-radius:6px;padding:14px 18px;margin:0 0 20px;">${c.reply}</div>` +
    p(`<strong>${esc(c.stay)}</strong><br>
      ${esc(c.website)}: <a href="${SITE_URL}" style="color:${PURPLE};">www.iwomanlife.com</a><br>
      Facebook: <a href="${FACEBOOK}" style="color:${PURPLE};">Intentional Woman</a><br>
      Instagram: <a href="${INSTAGRAM}" style="color:${PURPLE};">@iwoman.life</a>`) +
    p(esc(c.closing)) +
    `<p style="margin:0 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:18px;font-style:italic;color:${PURPLE};">${esc(c.motto)}</p>` +
    p(`${esc(c.signoff)}<br><strong>Antoinette N. Munkep</strong><br>Founder, Intentional Woman<br><span style="color:#7a5c93;">Empowering Women to Thrive</span>`) +
    `<p style="margin:18px 0 0;font-size:14px;color:#6b5a7a;">${esc(c.ps)}</p>`
  );
}

/** Welcome letter from the founder, in the member's preferred language. */
export function welcomeEmail(firstName: string, language: "en" | "fr" | "both"): Rendered {
  const first = firstName.trim() || "friend";
  const primary = language === "fr" ? "fr" : "en";
  const c = WELCOME[primary];
  let body = welcomeBlock(c, first);
  if (language === "both") {
    body += `<hr style="border:0;border-top:2px solid ${GOLD};margin:32px 0 24px;">` + welcomeBlock(WELCOME.fr, first);
  }
  const subject =
    language === "fr"
      ? "Bienvenue, Femme Intentionnelle. Vous êtes chez vous 💛"
      : "Welcome, Intentional Woman. You belong here 💛";
  const text = [c.hello(first), ...c.paras.map((x) => x.replace(/<[^>]+>/g, "")), c.looking, ...c.bullets.map((b) => `- ${b}`), c.reply.replace(/<[^>]+>/g, ""), `${c.stay}
www.iwomanlife.com
Facebook: Intentional Woman
Instagram: @iwoman.life`, c.closing, c.motto, `${c.signoff}
Antoinette N. Munkep
Founder, Intentional Woman
Empowering Women to Thrive`, c.ps].join("\n\n");
  return {
    subject,
    html: shell({
      preheader: c.paras[0],
      eyebrow: language === "fr" ? "Bienvenue dans la communauté" : "Welcome to the community",
      title: c.title(first),
      body,
      cta: { label: language === "fr" ? "Visiter le site" : "Visit our website", href: SITE_URL },
      footerNote: c.footer,
    }),
    text,
  };
}

export type NewMemberInput = {
  memberId: string;
  name: string;
  email: string;
  whatsapp?: string;
  location: string;
  age?: string;
  season?: string;
  interests: string;
  engagement?: string;
  language: string;
  source?: string;
  consentEmail: boolean;
  consentWhatsapp: boolean;
};

/** Alert to the owner for every new community member. */
export function newMemberOwnerEmail(m: NewMemberInput): Rendered {
  const rows: [string, string | undefined][] = [
    ["Member ID", m.memberId],
    ["Name", m.name],
    ["Email", m.email],
    ["WhatsApp", m.whatsapp],
    ["Location", m.location],
    ["Age range", m.age],
    ["Professional season", m.season],
    ["Growth areas", m.interests],
    ["Wants to engage via", m.engagement],
    ["Language", m.language],
    ["Heard about us via", m.source],
    ["Email consent", m.consentEmail ? "Yes" : "No"],
    ["WhatsApp consent", m.consentWhatsapp ? "Yes" : "No"],
  ];
  return {
    subject: `New community member: ${m.name} (${m.memberId})`,
    html: shell({
      preheader: `${m.name} from ${m.location} just joined the community.`,
      eyebrow: "New member",
      title: `${m.name} just joined`,
      body: detailsTable(rows) + p(`Reply to this email to welcome ${esc(m.name)} personally.`),
      footerNote: "Internal notification from the Intentional Woman website.",
    }),
    text: `New community member\n\n${textRows(rows)}`,
  };
}
