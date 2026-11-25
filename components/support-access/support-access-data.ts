export const WHY_SUPPORT_BULLETS = [
  "Workforce productivity",
  "Economic participation",
  "Leadership pipelines",
  "Community stability",
] as const;

export type SupportContributionKind =
  "masterclass" | "mentorship" | "school-tour" | "conference";

export const CONTRIBUTION_LABELS: Record<SupportContributionKind, string> = {
  masterclass: "Masterclass",
  mentorship: "Six-Month Mentorship",
  "school-tour": "Sponsor Girls: Intentional Girl School Tour",
  conference: "Intentional Woman Conference",
};

/** Placeholder prices (USD). Replace with real prices when confirmed. */
export const SUPPORT_AMOUNT_TIERS: Record<
  SupportContributionKind,
  readonly { label: string; amount: number }[]
> = {
  masterclass: [
    { label: "1 woman", amount: 100 },
    { label: "3 women", amount: 280 },
    { label: "10 women", amount: 900 },
  ],
  mentorship: [
    { label: "1 woman", amount: 250 },
    { label: "3 women", amount: 700 },
    { label: "5 women", amount: 1100 },
  ],
  "school-tour": [
    { label: "5 girls", amount: 50 },
    { label: "20 girls", amount: 180 },
    { label: "50 girls", amount: 400 },
  ],
  conference: [
    { label: "1 ticket", amount: 40 },
    { label: "5 tickets", amount: 180 },
    { label: "20 tickets", amount: 650 },
  ],
};

export const SUPPORT_TIER_CARDS = [
  {
    kind: "masterclass" as const,
    title: "Masterclass",
    tagline: "Cohort-based learning · Sponsor a seat",
    intro:
      "Fund a woman's place in the Intentional Woman Masterclass, a structured journey through Identity, Capability, Income and Leadership. Your support covers:",
    bullets: [
      "Live Monday masterclasses and Friday working sessions",
      "Workbooks and learning materials",
      "A written personal plan she leaves with",
    ],
    ideal:
      "Individuals and professionals who want to create direct, tangible impact.",
    accessNote: "Tap an amount to open the form with that option selected.",
  },
  {
    kind: "mentorship" as const,
    title: "Six-Month Mentorship",
    tagline: "Ongoing guidance · Sustained growth",
    intro:
      "Sponsor a woman through six months of guided mentorship and accountability, so growth continues long after the classroom or event ends. This includes:",
    bullets: [
      "Regular one-on-one or small-group mentor sessions",
      "Goal setting and accountability check-ins",
      "Practical support turning plans into results",
    ],
    ideal:
      "Organizations, foundations, and individuals seeking deeper, lasting impact.",
    accessNote: "Tap an amount to open the form with that option selected.",
  },
  {
    kind: "school-tour" as const,
    title: "Sponsor Girls: Intentional Girl School Tour",
    tagline: "Early impact · Girls aged 12–20",
    intro:
      "Help bring the Intentional Girl School Tour to more girls. Each three-hour session covers identity, peer pressure, and vision and focus. Your gift supports:",
    bullets: [
      "Facilitators and session delivery in schools",
      "Printed materials and take-home Future Maps",
      "Reaching girls in schools that cannot cover the cost",
    ],
    ideal:
      "Anyone who wants to invest in the next generation of intentional women.",
    accessNote: "Tap an amount to open the form with that option selected.",
  },
  {
    kind: "conference" as const,
    title: "Intentional Woman Conference",
    tagline: "Flagship event · Sponsor attendance",
    intro:
      "Enable women to attend the Intentional Woman Conference, our flagship gathering where women are equipped, challenged and celebrated. Your support helps with:",
    bullets: [
      "Conference tickets for women who cannot afford them",
      "Keynotes, sessions and practical income-focused training",
      "A lasting community of purpose-driven peers",
    ],
    ideal:
      "Corporations, institutions, and individuals who want to back women at scale.",
    accessNote: "Tap an amount to open the form with that option selected.",
  },
] as const;
