"use client";

import { useState, type FormEvent } from "react";
import {
  MAX_GIFT,
  MIN_GIFT,
  TOUR,
  TOUR_GIFTS,
  TOUR_PACKAGES,
  formatFcfa,
  withFee,
} from "@/lib/school-tour/tour-data";

const inputClass =
  "w-full rounded-lg border border-iw-purple/15 bg-iw-mist/40 px-4 py-3 font-sans text-iw-purple placeholder:text-iw-purple/35 focus:border-iw-gold focus:outline-none focus:ring-1 focus:ring-iw-gold";
const labelClass =
  "font-blueprint mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-iw-purple/55";

type Choice = { id: string; label: string; amount: number | null };

export function TourCheckout() {
  const [choice, setChoice] = useState<Choice>({
    id: TOUR_GIFTS[0].id,
    label: TOUR_GIFTS[0].label,
    amount: TOUR_GIFTS[0].amount,
  });
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const isCustom = choice.id === "custom";
  const amount = isCustom ? Math.round(Number(custom)) : choice.amount;
  const valid =
    Number.isInteger(amount) && amount! >= MIN_GIFT && amount! <= MAX_GIFT;

  const breakdown = valid ? withFee(amount!) : null;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!valid || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/school-tour/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          name,
          email,
          label: isCustom ? "Custom gift" : choice.label,
        }),
      });
      const data = (await res.json()) as { link?: string; error?: string };
      if (!res.ok || !data.link) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }
      window.location.assign(data.link);
    } catch {
      setError("Network problem. Please try again.");
      setBusy(false);
    }
  }

  const pick = (id: string, label: string, amt: number) =>
    setChoice({ id, label, amount: amt });

  const tile = (active: boolean) =>
    `w-full rounded-xl border px-4 py-3 text-left transition-[border-color,background-color] ${
      active
        ? "border-iw-gold bg-iw-gold/15 ring-1 ring-iw-gold"
        : "border-iw-purple/15 bg-iw-white hover:border-iw-gold/60"
    }`;

  return (
    <form onSubmit={submit} className="space-y-10">
      <div>
        <h3 className="font-display text-xl font-semibold text-iw-purple">
          Give to girls
        </h3>
        <p className="font-sans mt-1 text-sm text-iw-purple/65">
          Every {formatFcfa(TOUR.perGirl)} gives one girl the full three-hour session
          and a workbook of her own.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {TOUR_GIFTS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => pick(g.id, g.label, g.amount)}
              className={tile(choice.id === g.id)}
              aria-pressed={choice.id === g.id}
            >
              <span className="font-display block text-base font-semibold text-iw-purple">
                {g.label}
              </span>
              <span className="font-blueprint mt-1 block text-sm text-iw-gold">
                {formatFcfa(g.amount)}
              </span>
              <span className="font-sans mt-1 block text-xs text-iw-purple/60">
                {g.detail}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-semibold text-iw-purple">
          Become a partner
        </h3>
        <p className="font-sans mt-1 text-sm text-iw-purple/65">
          Sponsor named schools and receive photos, stories and results from them.
          Each school is {formatFcfa(TOUR.perSchool)}. Partner commitments close{" "}
          {TOUR.deadline}.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TOUR_PACKAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => pick(p.id, p.label, p.amount)}
              className={tile(choice.id === p.id)}
              aria-pressed={choice.id === p.id}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-display text-base font-semibold text-iw-purple">
                  {p.label}
                </span>
                <span className="font-blueprint text-sm text-iw-gold">
                  {formatFcfa(p.amount)}
                </span>
              </span>
              <span className="font-sans mt-1 block text-xs text-iw-purple/70">
                {p.detail}
              </span>
              <span className="font-sans mt-1 block text-xs text-iw-purple/50">
                {p.perks}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setChoice({ id: "custom", label: "Custom gift", amount: null })}
          className={tile(isCustom)}
          aria-pressed={isCustom}
        >
          <span className="font-display block text-base font-semibold text-iw-purple">
            Another amount
          </span>
          <span className="font-sans mt-1 block text-xs text-iw-purple/60">
            Any amount helps with logistics, materials and reporting.
          </span>
        </button>
        {isCustom ? (
          <label className="mt-3 block">
            <span className={labelClass}>Amount (FCFA)</span>
            <input
              type="number"
              inputMode="numeric"
              min={MIN_GIFT}
              max={MAX_GIFT}
              step={500}
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              className={inputClass}
              placeholder={`Minimum ${MIN_GIFT.toLocaleString("en-US")}`}
            />
          </label>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Name or organisation</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            autoComplete="name"
          />
        </label>
        <label className="block">
          <span className={labelClass}>Email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            autoComplete="email"
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="font-sans text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      {breakdown ? (
        <dl className="font-sans space-y-1 rounded-xl border border-iw-purple/10 bg-iw-white p-4 text-sm text-iw-purple/80">
          <div className="flex justify-between">
            <dt>Your gift</dt>
            <dd>{formatFcfa(amount!)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Payment processing fee (3%)</dt>
            <dd>{formatFcfa(breakdown.fee)}</dd>
          </div>
          <div className="flex justify-between border-t border-iw-purple/10 pt-1 font-semibold text-iw-purple">
            <dt>Total you pay</dt>
            <dd>{formatFcfa(breakdown.total)}</dd>
          </div>
        </dl>
      ) : null}

      <button
        type="submit"
        disabled={!valid || busy}
        className="font-accent w-full rounded-sm bg-iw-gold py-4 text-sm font-bold uppercase tracking-widest text-iw-purple transition-[filter,opacity] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy
          ? "Redirecting to secure payment…"
          : valid
            ? `Pay ${formatFcfa(breakdown!.total)}`
            : "Choose an amount"}
      </button>
      <p className="font-sans text-center text-xs text-iw-purple/55">
        Pay securely with MTN or Orange Mobile Money through Fapshi. The small processing fee is added so your full gift reaches the girls. For partner
        packages we will follow up with a short partnership letter confirming your
        schools and recognition.
      </p>
    </form>
  );
}
