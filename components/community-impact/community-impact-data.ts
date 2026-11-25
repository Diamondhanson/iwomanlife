/**
 * Programme timeline: 1st, 3rd & 4th edition use local galleries (`edition-galleries.ts`);
 * 2nd uses Unsplash (`next.config` remotePatterns).
 */

import type { StaticImageData } from "next/image";

import {
  FIRST_EDITION_GALLERY,
  SECOND_EDITION_GALLERY,
  THIRD_EDITION_GALLERY,
  FOURTH_EDITION_GALLERY,
} from "./edition-galleries";

import walk1 from "@/assets/power walk/walk-1.jpeg";
import walk2 from "@/assets/power walk/walk-2.jpeg";
import walk3 from "@/assets/power walk/walk-3.jpeg";
import walk4 from "@/assets/power walk/walk-4.jpeg";
import walk5 from "@/assets/power walk/walk-5.jpeg";
import walk6 from "@/assets/power walk/walk-6.jpeg";
import walk7 from "@/assets/power walk/walk-7.jpeg";
import walk8 from "@/assets/power walk/walk-8.jpeg";

import spkDelphine from "@/assets/speakers/Delfine-Nforngwei.jpeg";
import spkJude from "@/assets/speakers/Jude-Bonsi.jpeg";
import spkAyuk from "@/assets/speakers/Ayuk-Rennet.jpeg";
import spkLeila from "@/assets/speakers/Leila-KIGHA.jpeg";
import spkCommy from "@/assets/speakers/Commy-Musa.jpeg";
import spkTebo from "@/assets/speakers/Mme-Tebo-Louise.jpeg";
import spkZeh from "@/assets/speakers/Zeh-Christelle-Nadesh.jpg";
import spkAlNita from "@/assets/speakers/Al-nita Mouen.jpg";
import spkClarisse from "@/assets/speakers/Clarisse Ndinge.jpg";
import spkKaren from "@/assets/speakers/Keren Naira Ngon.jpg";
import spkSolange from "@/assets/speakers/Solange rock.jpg";
import spkSandy from "@/assets/speakers/Nyangha Sandy.jpg";
import spkIfaana from "@/assets/speakers/Ifaana qualar.jpg";
import spkEva from "@/assets/speakers/eva mballa.jpg";

export type ConferenceChapterTheme =
  | "foundation"
  | "awakening"
  | "zenith"
  | "victory";

export const TIMELINE = {
  y2023: {
    year: "2023",
    name: "No More Excuses",
    epithet: "First edition",
    body: "We opened with a clear mandate: stop outsourcing your future to circumstance. Sessions tackled limiting beliefs, personal accountability, and the courage to begin—so women left with practical next steps, not another reason to wait.",
    gallery: FIRST_EDITION_GALLERY,
    theme: "foundation" as const,
  },
  y2024: {
    year: "2024",
    name: "Invest in Yourself. Grow",
    epithet: "Second edition",
    body: "The room centred on self-investment as strategy—financial literacy intensives, skills and career growth tracks, wellbeing and resilience, and reframing development as capital you compound over time, not a luxury you postpone.",
    gallery: SECOND_EDITION_GALLERY,
    theme: "awakening" as const,
  },
  y2026: {
    year: "2026",
    name: "The Audacity to Win",
    epithet: "Fourth edition",
    body: "Identity, growth and leadership took centre stage as women were challenged to compete, build and finish strong without shrinking their values. Keynotes, panels and candid conversations turned ambition into practice, and the room left with the nerve to claim the win.",
    gallery: FOURTH_EDITION_GALLERY,
    theme: "victory" as const,
  },
  y2025: {
    year: "2025",
    name: "Arise and Shine",
    epithet: "Third edition",
    body: "We turned up the lights on visibility and voice—keynotes and breakouts on stepping forward with clarity, leadership in public and private life, and carrying purpose into rooms where decisions are made, so rising wasn’t a slogan but a shared practice.",
    gallery: THIRD_EDITION_GALLERY,
    theme: "zenith" as const,
  },
} as const;

export const WALK_FRAMES: readonly { src: StaticImageData; alt: string }[] = [
  { src: walk1, alt: "The iWoman Power Walk — participants in motion" },
  { src: walk2, alt: "The iWoman Power Walk — walking together through the city" },
  { src: walk3, alt: "The iWoman Power Walk — the crowd on the move" },
  { src: walk4, alt: "The iWoman Power Walk — women marching with purpose" },
  { src: walk5, alt: "The iWoman Power Walk — energy along the route" },
  { src: walk6, alt: "The iWoman Power Walk — community on the walk" },
  { src: walk7, alt: "The iWoman Power Walk — stepping out in unity" },
  { src: walk8, alt: "The iWoman Power Walk — declaring the city ours" },
];

export const MENTORS: readonly {
  name: string;
  title: string;
  kind: string;
  src: StaticImageData;
  alt: string;
  /** CSS object-position for the square crop, e.g. "50% 20%". */
  position?: string;
}[] = [
  {
    name: "Delphine Nforgwei",
    title: "Coach & Counselor",
    kind: "Keynote Speaker",
    src: spkDelphine,
    alt: "Portrait of Delphine Nforgwei, Keynote Speaker",
  },
  {
    name: "Jude Bonsi",
    title: "Information Systems Engineer",
    kind: "Master Mind Instructor",
    src: spkJude,
    alt: "Portrait of Jude Bonsi, Master Mind Instructor",
  },
  {
    name: "Ayuk Rennet",
    title: "Multimedia Journalist · Founder, Apex Communication",
    kind: "Event Moderator (MC)",
    src: spkAyuk,
    alt: "Portrait of Ayuk Rennet, Event Moderator",
  },
  {
    name: "Leila Kigha",
    title: "Communication & Brand Specialist",
    kind: "Panelist",
    src: spkLeila,
    alt: "Portrait of Leila Kigha, Panelist",
  },
  {
    name: "Commy Musa",
    title:
      "Field Communications Coordinator, West & Central Africa at CBM (Christian Blind Mission) · Founder, SisterSpeak237",
    kind: "Speaker",
    src: spkCommy,
    alt: "Portrait of Commy Musa, Founder of SisterSpeak237",
  },
  {
    name: "Mme Tebo Louise",
    title: "HSE Professional, Oil & Gas",
    kind: "Speaker",
    src: spkTebo,
    alt: "Portrait of Mme Tebo Louise, HSE Professional",
  },
  {
    name: "Zeh Christelle Nadesh",
    title: "Nurse Educator & Consultant",
    kind: "Speaker",
    src: spkZeh,
    alt: "Portrait of Zeh Christelle Nadesh, Nurse Educator and Consultant",
  },
  {
    name: "Al-Nita Mouen",
    title:
      "Managing Director, Studely Finance Cameroon · Banking Executive · Financial Inclusion Advocate & Author",
    kind: "Speaker",
    src: spkAlNita,
    alt: "Portrait of Al-Nita Mouen, Speaker",
  },
  {
    name: "Clarisse Ndinge",
    title:
      "Media Entrepreneur · PR Strategist · Digital Content Creator · Filmmaker",
    kind: "Panelist",
    src: spkClarisse,
    alt: "Portrait of Clarisse Ndinge, Panelist",
  },
  {
    name: "Karen Naira Ngon",
    title:
      "Women Banking Officer, Access Bank Cameroon · Certified Mental Health Advocate · Founder, Healing Your Inner Child",
    kind: "Panelist",
    src: spkKaren,
    alt: "Portrait of Karen Naira Ngon, Panelist",
  },
  {
    name: "Solange Rock",
    title:
      "Treasury Controller, Ministry of Finance · Lead Pastor, Christ Bride Assembly",
    kind: "Panelist",
    src: spkSolange,
    alt: "Portrait of Solange Rock, Panelist",
  },
  {
    name: "Nyangha Sandy",
    title:
      "Digital Brand Strategist · Marketing Expert · Skills Development Professional",
    kind: "Panelist",
    src: spkSandy,
    alt: "Portrait of Nyangha Sandy, Panelist",
  },
  {
    name: "Ifaana Kwala",
    title: "Communications & Public Relations Professional · Public Speaker",
    kind: "Panelist",
    src: spkIfaana,
    alt: "Portrait of Ifaana Kwala, Panelist",
  },
  {
    name: "Eva Mballa",
    title:
      "Journalist · Media Entrepreneur · Audiovisual Producer · Founder & CEO, Season Media",
    kind: "Panelist",
    src: spkEva,
    alt: "Portrait of Eva Mballa, Panelist",
  },
];
