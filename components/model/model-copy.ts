/** Canonical copy for /model (Our Model). */

export const MODEL_HERO = {
  kicker: "Our Model",
  subkicker: "Intentional progression",
  title: "",
  lead:
    "At the core of IWOMAN is a clear and intentional progression. We believe that sustainable economic empowerment begins internally with identity and must be supported externally through skills, systems, and opportunity.",
  note:
    "When women are equipped with the right identity, systems, and support, the outcome is not just personal transformation, it is economic expansion and societal progress.",
  programsLead:
    "Our programs are designed to guide women through this full journey:",
  journeyClosing:
    "This is not theoretical. It is structured, practical, and outcome-driven.",
} as const;

/** Hero journey cards: title + short description (no separate stage sections on page). */
export const MODEL_JOURNEY_STEPS = [
  {
    id: 1 as const,
    label: "Identity",
    description:
      "Building clarity, confidence, emotional stability, and decision-making strength",
  },
  {
    id: 2 as const,
    label: "Capability",
    description:
      "Developing practical skills, financial literacy, and economic understanding",
  },
  {
    id: 3 as const,
    label: "Income",
    description:
      "Enabling women to generate, manage, and grow financial resources",
  },
  {
    id: 4 as const,
    label: "Leadership",
    description:
      "Positioning women to influence, lead, and create long-term impact",
  },
] as const;

export const WHAT_WE_DO = {
  title: "What We Do",
  lead: "IWOMAN designs and delivers integrated programs across five pillars:",
  items: [
    {
      title: "Cohort-Based Trainings (Masterclass)",
      description:
        "A structured masterclass journey through Identity, Capability, Income and Leadership. Each cohort opens with a free public preview, followed by four core weeks of live teaching and working sessions, so every woman leaves with clarity and a written plan to act on.",
    },
    {
      title: "Conferences and Empowerment Events",
      description:
        "The Intentional Woman Conference, the IWOMAN Power Walk and other practical, income-focused gatherings where women are equipped, challenged and celebrated, and leave with tools and connections that last.",
    },
    {
      title: "School Tours (Intentional Girl School Tour)",
      description:
        "A three-hour interactive session for girls aged 12 to 20, delivered in schools around Youth Week. Through identity, peer pressure, and vision and focus, girls learn to know who they are, choose their path and build their future.",
    },
    {
      title: "Institutional and Corporate Trainings",
      description:
        "We go into companies and organisations to train their teams in the personal skills that improve productivity, such as time and priority management, communication, emotional resilience, financial discipline and leadership.",
    },
    {
      title: "Mentorship Programs",
      description:
        "Ongoing guidance and accountability from women who have walked the path. Mentorship keeps growth consistent after the event or classroom ends, turning learning into action and action into lasting progress.",
    },
  ],
  closing:
    "Our approach is execution-first. It is focused on what women can apply, build, and sustain in real life.",
} as const;

export const PROBLEM = {
  title: "The Problem We Address",
  stats:
    "Across Africa, according to the World Bank, women represent over 50% of the population, yet McKinsey Global Institute reports that women contribute only approximately 33% of GDP. This is not a talent gap. It is a systems gap.",
  lead: "Women are navigating:",
  items: [
    {
      title: "Identity Confusion and Diminished Self-Agency",
      description:
        "Many women are navigating questions of identity, self-worth, purpose and personal direction. The pressure to meet societal expectations, fulfil multiple roles and constantly measure themselves against others often leaves them disconnected from their values, strengths and aspirations. This weak sense of self can undermine confidence, compromise decision-making and limit their ability to pursue opportunities with conviction.",
    },
    {
      title: "Untapped Potential and Capability Gaps",
      description:
        "Having ambition and potential does not always translate into the skills, knowledge, discipline and strategic capacity required to achieve meaningful results. Many women lack access to practical learning, relevant professional development, mentorship and the tools needed to turn their abilities into measurable personal and professional advancement.",
    },
    {
      title: "Financial Dependency and Limited Income Pathways",
      description:
        "Despite their education, experience and potential, many women struggle to achieve financial independence. Limited financial literacy, inadequate access to economic opportunities, weak entrepreneurial support and the inability to translate skills into sustainable income often leave women financially constrained and unable to build the economic security they desire.",
    },
    {
      title: "Competing Responsibilities and Stalled Personal Growth",
      description:
        "Women in their twenties, thirties and forties are often navigating the competing demands of career development, marriage, motherhood, family responsibilities and personal aspirations. Without the right support systems, boundaries, structures and personal management skills, these competing demands can result in burnout, inconsistent productivity, abandoned ambitions and years of postponed growth.",
    },
    {
      title: "Limited Leadership Exposure, Influence and Strategic Support",
      description:
        "Many capable women remain underrepresented in spaces where decisions are made, opportunities are created and influence is exercised. A lack of leadership development, professional networks, mentorship and access to strategic opportunities limits their ability to advance, exercise their influence, lead effectively and contribute meaningfully to their communities and industries.",
    },
    {
      title: "Fragmented Empowerment Without Sustainable Progress",
      description:
        "Women are frequently exposed to isolated empowerment conversations, motivational events and short-term interventions that inspire but do not necessarily equip them for lasting change. There is a need for structured, continuous development that connects self-awareness to practical capability, capability to economic advancement, and economic advancement to leadership and influence.",
    },
  ],
  closing:
    "Most existing solutions are event-driven, non-integrated, and difficult to scale. This results in women who are present, capable, and active, yet under-leveraged in economic systems and leadership pipelines.",
} as const;

export const COMMITMENT = {
  title: "Our Commitment",
  paragraphs: [
    "IWOMAN is building a future where women are not just supported to grow, but are structurally positioned to earn, lead, and influence at scale.",
    "When a woman is developed intentionally, her impact is not incremental, it is exponential.",
  ],
} as const;
