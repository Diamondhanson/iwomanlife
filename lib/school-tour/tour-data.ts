/** Single source of truth for the Intentional Girl School Tour (first edition, 2027). */

export const TOUR = {
  name: "Intentional Girl School Tour",
  tagline: "Know who you are. Choose your path. Build your future.",
  dates: "1–16 February 2027",
  cities: "Douala · Buea · Yaoundé",
  schools: 8,
  vision: "10,000+",
  firstEditionGirls: "1,200+",
  deadline: "4 January 2027",
  perGirl: 8000,
  perSchool: 1_200_000,
  goal: 10_000_000,
  contact: {
    name: "Antoinette Ngappou",
    role: "Founder, Intentional Woman",
    phones: ["+237 679 263 388", "+237 697 506 008"],
    email: "intentionalwomanlife@gmail.com",
  },
} as const;

export const TOUR_STATS = [
  { value: "10,000+", label: "Girls we aim to reach" },
  { value: "1,200+", label: "First-edition target" },
  { value: "8", label: "Schools in 2027" },
  { value: "3", label: "Cities in 2027" },
] as const;

export const TOUR_SESSIONS = [
  {
    n: "01",
    tag: "Identity",
    title: "Who Am I Without the Pressure",
    body: "Separating self-worth from popularity, appearance, grades and other people's approval.",
    output: "A personal identity statement",
  },
  {
    n: "02",
    tag: "Peer pressure",
    title: "The Courage to Choose",
    body: "Recognising manipulation, choosing healthy friendships and saying no with confidence.",
    output: "A personal boundary statement",
  },
  {
    n: "03",
    tag: "Vision & focus",
    title: "My Future Needs Me",
    body: "Linking today's choices to tomorrow's opportunities through goals, discipline and resilience.",
    output: "A one-page Future Map with three next actions",
  },
] as const;

export const TOUR_STOPS = [
  { city: "Douala", dates: "1–4 February", schools: 4, girls: "600" },
  { city: "Buea", dates: "9–10 February", schools: 2, girls: "300" },
  { city: "Yaoundé", dates: "15–16 February", schools: 2, girls: "300" },
] as const;

export const TAKE_HOME = [
  "Activity workbook and pen",
  "Identity statement",
  "Future Map",
  "Boundary statement and peer-pressure decision tool",
  "Commitment card",
] as const;

export const SAFEGUARDING = [
  "A written safeguarding protocol and school approval at every school",
  "Photos and video only under agreed consent procedures",
  "Before-and-after measurement and a report to every sponsor",
] as const;

export type TourGift = {
  id: string;
  label: string;
  detail: string;
  amount: number;
  /** Recognition benefits for sponsor packages */
  perks?: string;
};

/** Everyday gifts, priced per girl (FCFA 8,000 each). */
export const TOUR_GIFTS: readonly TourGift[] = [
  { id: "girl-1", label: "Sponsor 1 girl", detail: "One girl, one full session", amount: 8000 },
  { id: "girl-5", label: "Sponsor 5 girls", detail: "A small group", amount: 40000 },
  { id: "girl-25", label: "Sponsor 25 girls", detail: "A full classroom", amount: 200000 },
];

/** Partner packages from the sponsorship proposal. One school = 150+ girls = FCFA 1,200,000. */
export const TOUR_PACKAGES: readonly TourGift[] = [
  { id: "school", label: "School Partner", detail: "1 named school · 150+ girls", amount: 1_200_000, perks: "Logo at your school's activation and in workbooks · report and photos from your school" },
  { id: "supporting", label: "Supporting Partner", detail: "2 named schools · 300+ girls", amount: 2_500_000, perks: "Logo on the backdrop at all activations · reports and photos from two schools" },
  { id: "advocate", label: "Advocate Partner", detail: "3 named schools · 450+ girls", amount: 4_000_000, perks: "Logo on banners and workbooks · invitation to observe one activation" },
  { id: "ambassador", label: "Ambassador Partner", detail: "4 named schools · 600+ girls", amount: 5_000_000, perks: "Logo on banners and workbooks · observe one activation · highlight video" },
  { id: "champion", label: "Champion Partner", detail: "5 named schools · 750+ girls", amount: 6_000_000, perks: "Logo on banners and workbooks · observe one activation · highlight video" },
  { id: "premier", label: "Premier Partner", detail: "6 named schools · 900+ girls", amount: 8_000_000, perks: "Logo on banners and workbooks · observe one activation · highlight video" },
  { id: "lead", label: "Lead Partner", detail: "All 8 schools · 1,200+ girls", amount: 10_000_000, perks: "Exclusive Lead Partner title · most prominent logo · reports for all eight schools" },
];

export const MIN_GIFT = 1000;
export const MAX_GIFT = 20_000_000;

/** Fapshi charges 3% on collections. The payer covers it so the gift arrives in full. */
export const FEE_RATE = 0.03;

export function withFee(amount: number) {
  const total = Math.ceil(amount / (1 - FEE_RATE));
  return { total, fee: total - amount };
}

export function formatFcfa(n: number) {
  return `FCFA ${n.toLocaleString("en-US")}`;
}
