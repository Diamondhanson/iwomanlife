import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TourCheckout } from "@/components/school-tour/tour-checkout";
import {
  SAFEGUARDING,
  TAKE_HOME,
  TOUR,
  TOUR_SESSIONS,
  TOUR_STATS,
  TOUR_STOPS,
  formatFcfa,
} from "@/lib/school-tour/tour-data";

export const metadata: Metadata = {
  title: "Intentional Girl School Tour",
  description:
    "Our vision is to reach 10,000+ girls. We start 1–16 February 2027 with a first target of 1,200+ girls in eight schools across Douala, Buea and Yaoundé. Sponsor a girl or a school.",
};

const eyebrow =
  "font-accent text-xs font-bold uppercase tracking-[0.32em] text-iw-gold";
const h2 =
  "font-display mt-3 text-3xl font-semibold tracking-tight text-iw-purple sm:text-4xl";

export default function SchoolTourPage() {
  return (
    <main className="flex flex-1 flex-col bg-iw-mist">
      <section className="relative isolate overflow-hidden bg-iw-purple px-5 pb-20 pt-32 text-white sm:px-8 sm:pt-40">
        <Image
          src="/images/school-tour-girls-reading.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-25"
        />
        <div className="mx-auto max-w-5xl text-center">
          <p className={eyebrow}>First edition · {TOUR.dates}</p>
          <h1 className="font-display mt-4 text-balance text-white text-4xl font-semibold uppercase leading-tight tracking-[0.04em] sm:text-6xl">
            Intentional Girl School Tour
          </h1>
          <p className="font-display mt-4 text-xl font-extralight text-iw-gold sm:text-3xl">
            {TOUR.tagline}
          </p>
          <p className="font-sans mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            A structured personal-development tour giving girls the identity,
            courage and vision to make responsible choices and build purposeful
            futures. Our vision is to reach 10,000+ girls. This session, our
            starting target is to reach at least 1,200 girls in eight secondary
            schools across Douala, Buea and Yaoundé.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#give"
              className="font-accent inline-flex min-h-12 items-center justify-center rounded-sm bg-iw-gold px-8 text-sm font-bold uppercase tracking-widest text-iw-purple no-underline hover:brightness-105"
            >
              Sponsor a girl or school
            </a>
            <a
              href="#about"
              className="font-accent inline-flex min-h-12 items-center justify-center rounded-sm border-2 border-white/80 px-8 text-sm font-bold uppercase tracking-widest text-white no-underline hover:bg-white/10"
            >
              Learn more
            </a>
          </div>
          <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {TOUR_STATS.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/15 bg-white/10 p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-blueprint text-3xl font-semibold text-iw-gold">
                  {s.value}
                </dd>
                <p className="font-sans mt-1 text-xs text-white/75">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className={eyebrow}>The need</p>
          <h2 className={h2}>Reach her before the pressure decides for her</h2>
          <p className="font-sans mt-5 text-lg leading-relaxed text-iw-purple/85">
            Adolescence is when a girl&apos;s identity, confidence, relationships and
            decision-making habits begin to take shape. Many girls go through these
            years without positive role models, practical life guidance or a safe
            place to talk about the pressures they face: comparison and social
            media, bullying, sexual pressure, risky relationships, alcohol and
            drugs, academic anxiety and uncertainty about the future.
          </p>
          <p className="font-sans mt-4 text-lg leading-relaxed text-iw-purple/85">
            Exam preparation is essential, but it does not teach a girl how to
            recognise manipulation, set boundaries or turn a dream into
            disciplined action. This tour does.
          </p>
        </div>
      </section>

      <section className="bg-iw-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className={eyebrow}>The experience</p>
          <h2 className={h2}>Three hours, three sessions, one written vision</h2>
          <p className="font-sans mt-4 max-w-3xl text-lg leading-relaxed text-iw-purple/80">
            Each school hosts a three-hour interactive session led by trained
            facilitators, in English or French, for girls aged 12 to 20 (Form Three
            to Upper Sixth). Every 45-minute session uses storytelling, discussion
            and role-play, and ends with a written commitment.
          </p>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {TOUR_SESSIONS.map((s) => (
              <li key={s.n} className="rounded-2xl border border-iw-purple/10 bg-iw-mist p-6">
                <span className="font-blueprint text-3xl font-semibold text-iw-gold">
                  {s.n}
                </span>
                <p className="font-accent mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-iw-purple/55">
                  {s.tag}
                </p>
                <h3 className="font-display mt-1 text-xl font-semibold text-iw-purple">
                  {s.title}
                </h3>
                <p className="font-sans mt-3 text-sm leading-relaxed text-iw-purple/80">
                  {s.body}
                </p>
                <p className="font-sans mt-4 border-t border-iw-purple/10 pt-3 text-sm font-medium text-iw-purple">
                  <span className="text-iw-gold">She leaves with:</span> {s.output}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className={eyebrow}>Where the tour goes</p>
            <h2 className={h2}>Starting with 1,200+ girls in three cities</h2>
            <ul className="mt-6 divide-y divide-iw-purple/10 rounded-2xl border border-iw-purple/10 bg-iw-white">
              {TOUR_STOPS.map((s) => (
                <li key={s.city} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div>
                    <p className="font-display text-lg font-semibold text-iw-purple">
                      {s.city}
                    </p>
                    <p className="font-sans text-sm text-iw-purple/65">{s.dates}</p>
                  </div>
                  <p className="font-sans text-right text-sm text-iw-purple/80">
                    {s.schools} schools · {s.girls}+ girls
                  </p>
                </li>
              ))}
            </ul>
            <p className="font-sans mt-4 text-sm text-iw-purple/65">
              This first edition is our starting point toward 10,000+ girls. It is
              held around Cameroon Youth Week, and every partner school receives
              the same programme, delivered by our trained facilitators.
            </p>
          </div>
          <div>
            <p className={eyebrow}>What every girl takes home</p>
            <h2 className={h2}>Something she can keep</h2>
            <ul className="font-sans mt-6 space-y-3 text-lg text-iw-purple/85">
              {TAKE_HOME.map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-iw-gold" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="font-sans mt-6 rounded-xl border border-iw-gold/40 bg-iw-gold/10 p-4 text-sm leading-relaxed text-iw-purple/85">
              {SAFEGUARDING.join(". ")}.
            </p>
          </div>
        </div>
      </section>

      <section
        id="give"
        className="scroll-mt-20 bg-iw-white px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-4xl">
          <p className={eyebrow}>How to support</p>
          <h2 className={h2}>Sponsor a girl. Sponsor a school.</h2>
          <p className="font-sans mt-4 text-lg leading-relaxed text-iw-purple/80">
            One school is {formatFcfa(TOUR.perSchool)}, reaching at least 150 girls
            at {formatFcfa(TOUR.perGirl)} each. Our goal for this first edition is{" "}
            {formatFcfa(TOUR.goal)}, enough to reach all eight schools. Gifts above whole schools fund logistics,
            materials and reporting, and every sponsor receives the end-of-tour
            impact and financial report.
          </p>
          <div className="mt-10 rounded-2xl border border-iw-purple/10 bg-iw-mist/60 p-6 sm:p-8">
            <TourCheckout />
          </div>
          <div className="font-sans mt-10 rounded-2xl bg-iw-purple p-6 text-white sm:p-8">
            <p className="font-display text-xl font-semibold text-white">
              Prefer to talk first, or support in kind?
            </p>
            <p className="mt-2 text-white/80">
              Custom cash and in-kind partnerships are welcome. Contact{" "}
              {TOUR.contact.name}, {TOUR.contact.role}.
            </p>
            <p className="mt-4 text-sm text-white/90">
              {TOUR.contact.phones.join(" / ")} ·{" "}
              <a
                href={`mailto:${TOUR.contact.email}`}
                className="text-iw-gold underline underline-offset-4"
              >
                {TOUR.contact.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <p className={eyebrow}>Are you a school?</p>
          <h2 className={h2}>Bring the tour to your school</h2>
          <p className="font-sans mt-4 text-lg leading-relaxed text-iw-purple/85">
            We ask your school to approve a three-hour slot in February 2027, a hall
            or large room with power, help gathering participants, and a staff
            contact. We provide the curriculum, facilitators, safeguarding lead,
            workbooks and sound. Reach out to arrange a meeting.
          </p>
          <Link
            href="/contact"
            className="font-accent mt-6 inline-flex min-h-12 items-center justify-center rounded-sm border-2 border-iw-purple px-8 text-xs font-bold uppercase tracking-widest text-iw-purple no-underline transition-colors hover:bg-iw-purple hover:text-white"
          >
            Contact us
          </Link>
          <p className="font-sans mt-10 text-sm text-iw-purple/60">
            An initiative of Eden Drita Foundation. The tour is a first-edition
            pilot, built to be evaluated and grown into an annual programme.
          </p>
        </div>
      </section>
    </main>
  );
}
