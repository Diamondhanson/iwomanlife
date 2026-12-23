"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TOUR, TOUR_STATS } from "@/lib/school-tour/tour-data";

export function SchoolTourSection() {
  return (
    <section
      id="school-tour"
      className="scroll-mt-20 bg-iw-purple px-5 py-20 text-white sm:px-8 sm:py-24 md:px-12 lg:px-16"
      aria-labelledby="school-tour-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-accent mb-3 text-xs font-bold uppercase tracking-[0.35em] text-iw-gold">
            Coming up · {TOUR.dates}
          </p>
          <h2
            id="school-tour-heading"
            className="font-display mb-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            The Intentional Girl School Tour
          </h2>
          <p className="font-sans mb-4 text-lg leading-relaxed text-white/85">
            Our vision is to reach 10,000+ girls with identity, courage and
            vision. We begin in February 2027 with a three-hour session in
            eight secondary schools across Douala, Buea and Yaoundé, aiming for
            at least 1,200 girls in this first edition.
          </p>
          <p className="font-sans mb-8 text-base leading-relaxed text-white/70">
            Every girl leaves with a workbook, a personal identity statement and
            her own Future Map. You can sponsor a girl or a whole school.
            Partner commitments close {TOUR.deadline}.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/school-tour#give"
              className="font-accent inline-flex min-h-12 items-center justify-center rounded-sm bg-iw-gold px-8 text-xs font-bold uppercase tracking-widest text-iw-purple no-underline transition-[filter] hover:brightness-105"
            >
              Sponsor a girl or school
            </Link>
            <Link
              href="/school-tour"
              className="font-accent inline-flex min-h-12 items-center justify-center rounded-sm border-2 border-white/70 px-8 text-xs font-bold uppercase tracking-widest text-white no-underline transition-colors hover:bg-white/10"
            >
              Learn about the tour
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-2 ring-iw-gold/40 ring-inset">
            <Image
              src="/images/school-tour-girls-reading.jpg"
              alt="Girls in school uniform reading together in a bright classroom (stock photo)"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <dl className="mt-5 grid grid-cols-4 gap-3">
            {TOUR_STATS.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/15 bg-white/10 p-3 text-center">
                <dd className="font-blueprint text-xl font-semibold text-iw-gold sm:text-2xl">
                  {s.value}
                </dd>
                <dt className="font-sans mt-1 text-[10px] leading-tight text-white/70 sm:text-xs">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
