"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  CONTRIBUTION_LABELS,
  SUPPORT_AMOUNT_TIERS,
  SUPPORT_TIER_CARDS,
  WHY_SUPPORT_BULLETS,
  type SupportContributionKind,
} from "./support-access-data";
import { SupportAccessFormDialog } from "./support-access-form-dialog";

const tierMotion = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function BridgeSupportPage() {
  const reduceMotion = useReducedMotion();
  const instant = reduceMotion === true;
  const tiersRef = useRef<HTMLDivElement>(null);
  const tiersInView = useInView(tiersRef, { once: true, amount: 0.15 });

  const [formOpen, setFormOpen] = useState(false);
  const [formKind, setFormKind] =
    useState<SupportContributionKind>("masterclass");
  const [formInitialAmount, setFormInitialAmount] = useState<number | null>(
    null,
  );

  const openSupportForm = (
    kind: SupportContributionKind,
    amountUsd: number | null = null,
  ) => {
    setFormKind(kind);
    setFormInitialAmount(amountUsd);
    setFormOpen(true);
  };

  return (
    <div className="bg-iw-white text-iw-purple">
      <section
        className="border-b border-iw-purple/8 bg-iw-mist/50 px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
        aria-labelledby="support-hero-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-accent mb-4 text-xs font-bold uppercase tracking-[0.35em] text-iw-gold">
            Support access
          </p>
          <h1
            id="support-hero-heading"
            className="font-display text-balance text-3xl font-semibold tracking-tight text-iw-purple sm:text-4xl md:text-[2.65rem] md:leading-tight"
          >
            Expanding Access. Scaling Impact.
          </h1>
          <div className="font-sans mx-auto mt-8 max-w-2xl space-y-5 text-left text-base leading-relaxed text-iw-purple/82 sm:mt-10 sm:text-lg">
            <p>
              At IWOMAN, we understand a fundamental reality: the need for
              structured mentorship, personal development, and economic
              empowerment among women is significantly greater than the number
              of women who can currently afford access to it.
            </p>
            <p>
              This is not a question of ambition or willingness—it is a question
              of access. Support Access is our structured mechanism for
              expanding participation and enabling more women to benefit from
              high-quality development programmes, regardless of immediate
              financial capacity.
            </p>
            <p>
              Positioned at the intersection of inclusion and performance,
              Support Access allows individuals and organizations to directly
              contribute to the development of women as economically active,
              leadership-ready contributors within society.
            </p>
          </div>
        </div>
      </section>

      <section
        className="border-b border-iw-purple/8 bg-iw-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
        aria-labelledby="why-support-heading"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="why-support-heading"
            className="font-display text-center text-2xl font-semibold tracking-tight text-iw-purple sm:text-3xl"
          >
            Why Support Access matters
          </h2>
          <p className="font-sans mx-auto mt-5 max-w-2xl text-center text-base text-iw-purple/78 sm:text-lg">
            When access is limited, potential remains underutilized. When access
            is expanded, outcomes multiply. Supporting women&apos;s development
            is not a social gesture—it is a strategic investment in:
          </p>
          <ul className="font-sans mx-auto mt-8 max-w-xl list-disc space-y-2 pl-5 text-base text-iw-purple/85 sm:text-lg">
            {WHY_SUPPORT_BULLETS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="font-sans mx-auto mt-8 text-center text-base leading-relaxed text-iw-purple/78 sm:text-lg">
            When a woman is equipped, the impact extends beyond the individual
            to families, institutions, and entire economies.
          </p>
        </div>
      </section>

      <section
        className="bg-iw-mist px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
        aria-labelledby="tiers-heading"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2
              id="tiers-heading"
              className="font-display text-2xl font-semibold tracking-tight text-iw-purple sm:text-3xl"
            >
              Support access tiers
            </h2>
            <p className="font-accent mt-2 text-xs font-bold uppercase tracking-[0.28em] text-iw-gold">
              Select your impact level
            </p>
          </div>

          <motion.div
            ref={tiersRef}
            className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-7"
            initial={instant ? false : "hidden"}
            animate={instant || tiersInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12, delayChildren: 0.04 },
              },
            }}
          >
            {SUPPORT_TIER_CARDS.map((tier) => (
              <motion.article
                key={tier.kind}
                variants={tierMotion}
                className="flex flex-col rounded-2xl border border-iw-gold/30 bg-iw-white/95 p-6 shadow-sm ring-1 ring-iw-gold/12 sm:p-8"
              >
                <h3 className="font-display text-xl font-semibold text-iw-purple sm:text-2xl">
                  {tier.title}
                </h3>
                <p className="font-accent mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-iw-purple/55">
                  {tier.tagline}
                </p>
                <p className="font-sans mt-5 text-sm leading-relaxed text-iw-purple/78 sm:text-base">
                  {tier.intro}
                </p>
                <ul className="font-sans mt-4 list-disc space-y-1.5 pl-5 text-sm text-iw-purple/80 sm:text-base">
                  {tier.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="font-sans mt-5 text-sm font-medium text-iw-purple">
                  <span className="text-iw-gold">Ideal for:</span> {tier.ideal}
                </p>
                <div className="mt-6 border-t border-iw-purple/10 pt-6">
                  <p className="font-blueprint text-[10px] font-medium uppercase tracking-[0.2em] text-iw-purple/50">
                    Sponsorship options
                  </p>
                  {tier.kind === "school-tour" ? (
                    <Link
                      href="/school-tour#give"
                      className="font-accent mt-3 inline-flex min-h-11 items-center justify-center rounded-sm bg-iw-gold px-6 py-3 text-xs font-bold uppercase tracking-widest text-iw-purple no-underline transition-[filter] hover:brightness-105"
                    >
                      Give to the School Tour
                    </Link>
                  ) : (
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                      {SUPPORT_AMOUNT_TIERS[tier.kind].map(
                        ({ label, amount }) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => openSupportForm(tier.kind, amount)}
                            className="rounded-xl border border-iw-purple/14 bg-iw-mist/50 px-3 py-2 text-left font-sans text-xs font-medium leading-snug text-iw-purple transition-colors hover:border-iw-gold/45 sm:text-sm"
                          >
                            {label}: ${amount}
                          </button>
                        ),
                      )}
                      <button
                        type="button"
                        onClick={() => openSupportForm(tier.kind, null)}
                        className="rounded-xl border border-dashed border-iw-purple/25 px-3 py-2 text-left font-sans text-xs font-medium text-iw-purple/85 sm:text-sm"
                      >
                        Other amount
                      </button>
                    </div>
                  )}
                  <p className="font-sans mt-2 text-xs text-iw-purple/55">
                    {tier.kind === "school-tour"
                      ? "Opens the School Tour page with secure Mobile Money checkout."
                      : tier.accessNote}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <div className="mx-auto mt-12 max-w-4xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
              {SUPPORT_TIER_CARDS.map((tier) =>
                tier.kind === "school-tour" ? (
                  <Link
                    key={tier.kind}
                    href="/school-tour#give"
                    className="font-accent inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-iw-gold px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-iw-purple no-underline transition-[filter,transform] hover:brightness-105 active:scale-[0.99] sm:w-auto sm:min-h-14 sm:px-10"
                  >
                    {CONTRIBUTION_LABELS[tier.kind]}
                  </Link>
                ) : (
                  <button
                    key={tier.kind}
                    type="button"
                    onClick={() => openSupportForm(tier.kind, null)}
                    className="font-accent min-h-12 w-full rounded-sm bg-iw-gold px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-iw-purple transition-[filter,transform] hover:brightness-105 active:scale-[0.99] sm:w-auto sm:min-h-14 sm:px-10"
                  >
                    {CONTRIBUTION_LABELS[tier.kind]}
                  </button>
                ),
              )}
            </div>
          </div>

          <p className="font-sans mx-auto mt-12 max-w-3xl border-t border-iw-purple/10 pt-8 text-center text-xs leading-relaxed text-iw-purple/60 sm:text-sm">
            Contributions made through Support Access are used to fund
            participation in IWOMAN programmes and services. These contributions
            are not classified as charitable donations and are not
            tax-deductible unless explicitly stated.
          </p>
        </div>
      </section>

      <section
        className="bg-iw-purple px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-10"
        aria-labelledby="contact-cta-heading"
      >
        <h2
          id="contact-cta-heading"
          className="font-display mx-auto max-w-2xl text-balance text-2xl font-semibold text-iw-white sm:text-3xl md:text-4xl"
        >
          Prefer to talk through partnership first?
        </h2>
        <Link
          href="/contact"
          className="font-accent mt-8 inline-flex min-h-14 items-center justify-center rounded-sm bg-iw-gold px-10 py-4 text-sm font-bold uppercase tracking-widest text-iw-purple no-underline transition-[filter,transform] hover:brightness-105 active:scale-[0.99] sm:min-h-[3.75rem] sm:px-14"
        >
          Contact our team
        </Link>
      </section>

      <SupportAccessFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setFormInitialAmount(null);
        }}
        contributionKind={formKind}
        initialAmountUsd={formInitialAmount}
      />
    </div>
  );
}
