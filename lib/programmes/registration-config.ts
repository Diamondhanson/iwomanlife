import {
  CONTRIBUTION_LABELS,
  type SupportContributionKind,
} from "@/components/support-access/support-access-data";

/** Programmes mirror the four offerings on the Support Access page. */
export type ProgrammeTrackId = SupportContributionKind;

export type ProgrammeTrackConfig = {
  id: ProgrammeTrackId;
  title: string;
  tagline: string;
  intro: string;
  /** What the programme includes */
  bullets: readonly string[];
  /** Who it is for */
  ideal: string;
  /** Longer explanation shown on the "Read more" page */
  readMore: readonly { heading: string; paragraphs: readonly string[] }[];
};

export const PROGRAMME_TRACKS: readonly ProgrammeTrackConfig[] = [
  {
    id: "masterclass",
    title: CONTRIBUTION_LABELS.masterclass,
    tagline: "Cohort-based learning",
    intro:
      "The Intentional Woman Masterclass is a structured, cohort-based journey through Identity, Capability, Income and Leadership, designed to move you from clarity to action.",
    bullets: [
      "Live Monday masterclasses and Friday working sessions",
      "Workbooks and learning materials",
      "A written personal plan you leave with",
    ],
    ideal:
      "Women and professionals ready to build identity, skills and income with a community.",
    readMore: [
      {
        heading: "About the Masterclass",
        paragraphs: [
          "The Intentional Woman Masterclass is a cohort-based programme built for women who are ready to stop drifting and start building. Rather than a one-off talk, it is a guided journey you walk alongside a community of women who are serious about growth.",
          "It is structured around four pillars: Identity, Capability, Income and Leadership. We begin with who you are and what you want, then build the skills, income pathways and leadership confidence to act on it.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Each week combines a live masterclass on Monday with a hands-on working session on Friday. The Monday session teaches the framework and the thinking; the Friday session is where you apply it to your own life, work or business, with feedback and accountability from facilitators and your cohort.",
          "Workbooks and learning materials support every session, so the learning stays practical and does not end when the call does.",
        ],
      },
      {
        heading: "What you leave with",
        paragraphs: [
          "By the end of the cohort you leave with a written personal plan: clear direction, defined next steps and the practical tools to carry them out. Many participants continue into the Six-Month Mentorship to keep that momentum going.",
        ],
      },
    ],
  },
  {
    id: "mentorship",
    title: CONTRIBUTION_LABELS.mentorship,
    tagline: "Ongoing guidance · Sustained growth",
    intro:
      "Six months of guided mentorship and accountability, so growth continues long after the classroom or event ends.",
    bullets: [
      "Regular one-on-one or small-group mentor sessions",
      "Goal setting and accountability check-ins",
      "Practical support turning plans into results",
    ],
    ideal:
      "Women who want deeper, lasting support to reach their goals.",
    readMore: [
      {
        heading: "About the Mentorship",
        paragraphs: [
          "Training can spark change, but lasting change needs time and support. The Six-Month Mentorship pairs you with experienced women who guide, challenge and encourage you as you turn your plans into results.",
          "It is designed for women who already know what they want to build, whether a career step, a business, a leadership role or a personal shift, and want steady guidance to get there.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Over six months you take part in regular one-on-one or small-group mentor sessions. Early on you set clear goals; after that, check-ins keep you accountable to them, adjusting the plan as real life happens.",
          "Between sessions, your mentor helps you solve the practical problems that usually stall progress: prioritising, making decisions, building confidence and following through.",
        ],
      },
      {
        heading: "What you leave with",
        paragraphs: [
          "At the end of the six months you have concrete progress to point to, a sharper sense of direction, and a mentor and peer network that continues beyond the programme.",
        ],
      },
    ],
  },
  {
    id: "school-tour",
    title: "Intentional Girl School Tour",
    tagline: "Early impact · Girls aged 12–20",
    intro:
      "A three-hour in-school session for girls covering identity, peer pressure, and vision and focus, helping them start their journey with intention.",
    bullets: [
      "Facilitated sessions delivered in schools",
      "Printed materials and take-home Future Maps",
      "Practical tools for identity, peer pressure and focus",
    ],
    ideal:
      "Schools and girls aged 12–20 who want to grow with confidence and direction.",
    readMore: [
      {
        heading: "About the School Tour",
        paragraphs: [
          "The Intentional Girl School Tour takes the IWOMAN message into schools, speaking directly to girls aged 12 to 20 at the stage where the choices they make begin to shape their future.",
          "Our belief is simple: the earlier a girl learns who she is and where she is going, the stronger her foundation for everything that follows.",
        ],
      },
      {
        heading: "What a session covers",
        paragraphs: [
          "Each visit is a three-hour facilitated session built around three themes: identity (knowing who you are and what you are worth), peer pressure (making your own decisions when the crowd pushes back) and vision and focus (choosing a direction and staying on it).",
          "Sessions are interactive, using discussion, reflection and practical exercises so girls actively take part rather than only listen.",
        ],
      },
      {
        heading: "What girls take home",
        paragraphs: [
          "Every girl leaves with printed materials and a Future Map, a simple tool to write down her vision and the first steps toward it, so the conversation continues after the facilitators have left.",
          "Schools that would like the tour to visit can register their interest, and supporters can also sponsor sessions for girls in schools that cannot cover the cost.",
        ],
      },
    ],
  },
  {
    id: "conference",
    title: CONTRIBUTION_LABELS.conference,
    tagline: "Flagship event",
    intro:
      "Our flagship gathering where women are equipped, challenged and celebrated, bringing together teaching, testimony and practical tools for your next chapter.",
    bullets: [
      "Keynotes and panels from leading women",
      "Practical, income-focused training",
      "A lasting community of purpose-driven peers",
    ],
    ideal:
      "Women who want to be inspired, connected and equipped for what's next.",
    readMore: [
      {
        heading: "About the Conference",
        paragraphs: [
          "The Intentional Woman Conference is IWOMAN's flagship gathering: a high-energy space where women come together to be equipped, challenged and celebrated.",
          "Since its first edition in 2023 it has grown each year, with themes including No More Excuses, Invest in Yourself, Arise and Shine, and The Audacity to Win.",
        ],
      },
      {
        heading: "What to expect",
        paragraphs: [
          "Expect keynotes, panels and candid conversations with women leading in business, finance, media, ministry and public service, alongside practical, income-focused training you can apply straight away.",
          "Beyond the sessions, the conference is a room full of women who are serious about purpose and impact, so the connections you make often matter as much as the content.",
        ],
      },
      {
        heading: "After the conference",
        paragraphs: [
          "The conference anchors our wider work, from the Power Walk to the Masterclass and Mentorship. Many women leave with a clear next step and continue their journey through our other programmes.",
        ],
      },
    ],
  },
];

export function isTrackId(s: string | null | undefined): s is ProgrammeTrackId {
  return !!s && PROGRAMME_TRACKS.some((t) => t.id === s);
}

export function getTrackById(id: ProgrammeTrackId): ProgrammeTrackConfig {
  const t = PROGRAMME_TRACKS.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown programme track: ${id}`);
  return t;
}
