"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { COUNTRIES, countryName } from "@/lib/join/countries";
import {
  AGE_RANGES,
  ENGAGEMENT,
  INTERESTS,
  LANGUAGES,
  SEASONS,
  SOURCES,
  T,
  type Lang,
  type Opt,
} from "@/lib/join/content";
import { Combobox } from "./combobox";

const input =
  "min-h-12 w-full rounded-lg border bg-white px-4 py-3 font-sans text-base text-iw-purple placeholder:text-iw-purple/35 transition-colors focus:border-iw-gold focus:outline-none focus:ring-2 focus:ring-iw-gold/40";
const labelCls =
  "font-accent mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-iw-purple/70";

type State = {
  firstName: string;
  lastName: string;
  email: string;
  dial: string;
  whatsapp: string;
  country: string;
  city: string;
  age: string;
  season: string;
  interests: string[];
  engagement: string[];
  language: string;
  source: string;
  consentEmail: boolean;
  consentWhatsapp: boolean;
  website: string;
};

const INITIAL: State = {
  firstName: "",
  lastName: "",
  email: "",
  dial: "CM",
  whatsapp: "",
  country: "CM",
  city: "",
  age: "",
  season: "",
  interests: [],
  engagement: [],
  language: "",
  source: "",
  consentEmail: false,
  consentWhatsapp: false,
  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Field({
  label,
  required,
  optional,
  optionalText,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  optionalText?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <span className={labelCls}>
        {label}
        {required ? <span className="text-iw-gold"> *</span> : null}
        {optional ? (
          <span className="ml-1 font-normal normal-case tracking-normal text-iw-purple/40">
            ({optionalText})
          </span>
        ) : null}
      </span>
      {children}
    </div>
  );
}

/** Pill selector. multi => checkbox semantics, otherwise radio. */
function Chips({
  options,
  lang,
  value,
  onChange,
  multi,
}: {
  options: Opt[];
  lang: Lang;
  value: string[];
  onChange: (v: string[]) => void;
  multi?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2.5" role={multi ? "group" : "radiogroup"}>
      {options.map((o) => {
        const on = value.includes(o.key);
        return (
          <button
            key={o.key}
            type="button"
            role={multi ? "checkbox" : "radio"}
            aria-checked={on}
            onClick={() =>
              onChange(
                multi
                  ? on
                    ? value.filter((k) => k !== o.key)
                    : [...value, o.key]
                  : [o.key],
              )
            }
            className={`min-h-11 rounded-full border px-4 py-2.5 text-left font-sans text-[15px] leading-snug transition-colors ${
              on
                ? "border-iw-purple bg-iw-purple text-white"
                : "border-iw-purple/20 bg-white text-iw-purple hover:border-iw-gold"
            }`}
          >
            {on ? <span className="mr-1.5 text-iw-gold">✓</span> : null}
            {o.label[lang]}
          </button>
        );
      })}
    </div>
  );
}

export function JoinForm() {
  const [lang, setLang] = useState<Lang>("en");
  const [step, setStep] = useState(1);
  const [f, setF] = useState<State>(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const t = T[lang];
  const progressRef = useRef<HTMLOListElement>(null);
  const toForm = () =>
    setTimeout(() => progressRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);

  const set = <K extends keyof State>(k: K, v: State[K]) => setF((s) => ({ ...s, [k]: v }));

  const countryOptions = useMemo(
    () =>
      COUNTRIES.map((c) => ({
        value: c.code,
        label: `${c.flag}  ${countryName(c.code, lang)}`,
        search: countryName(c.code, lang),
      })).sort((a, b) => a.search.localeCompare(b.search, lang)),
    [lang],
  );
  const dialOptions = useMemo(
    () =>
      COUNTRIES.map((c) => ({
        value: c.code,
        label: `${c.flag}  ${countryName(c.code, lang)}  ${c.dial}`,
        search: `${countryName(c.code, lang)} ${c.dial} ${c.code}`,
      })).sort((a, b) => a.search.localeCompare(b.search, lang)),
    [lang],
  );
  const dial = COUNTRIES.find((c) => c.code === f.dial);

  function validate(s: number): string | null {
    if (s === 1) {
      if (!f.firstName.trim() || !f.lastName.trim() || !f.email.trim() || !f.country || !f.city.trim())
        return t.errRequired;
      if (!EMAIL_RE.test(f.email.trim())) return t.errEmail;
    }
    if (s === 2 && f.interests.length === 0) return t.errInterests;
    if (s === 3) {
      if (!f.language) return t.errRequired;
      if (!f.consentEmail) return t.errConsent;
    }
    return null;
  }

  function next() {
    const err = validate(step);
    setError(err);
    if (err) return;
    setStep((s) => s + 1);
    toForm();
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (step < 3) return next();
    const err = validate(3);
    setError(err);
    if (err || busy) return;
    setBusy(true);
    try {
      const number = f.whatsapp.replace(/[^\d]/g, "").replace(/^0+/, "");
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: f.firstName,
          lastName: f.lastName,
          email: f.email,
          whatsapp: number ? `${dial?.dial ?? ""} ${number}` : "",
          country: f.country,
          city: f.city,
          age: f.age,
          season: f.season,
          interests: f.interests,
          engagement: f.engagement,
          language: f.language,
          source: f.source,
          consentEmail: f.consentEmail,
          consentWhatsapp: f.consentWhatsapp,
          formLanguage: lang,
          website: f.website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
      if (res.status === 409 || data.code === "duplicate") {
        setError(t.errDuplicate);
        return;
      }
      if (!res.ok) {
        setError(data.error ?? t.errGeneric);
        return;
      }
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError(t.errNetwork);
    } finally {
      setBusy(false);
    }
  }

  const border = (bad: boolean) => (bad ? "border-red-400" : "border-iw-purple/20");

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-24 pt-28 sm:px-6 sm:pt-36">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Image
          src="/images/iwoman-logo.png"
          alt="Intentional Woman"
          width={956}
          height={216}
          priority
          className="h-10 w-auto sm:h-12"
        />
        <div
          className="inline-flex rounded-full border border-iw-purple/20 p-0.5 font-accent text-[11px] font-bold tracking-[0.2em]"
          role="group"
          aria-label="Language"
        >
          {(["en", "fr"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLang(l);
                setError(null);
              }}
              aria-pressed={lang === l}
              className={`min-h-9 min-w-11 rounded-full px-3 uppercase transition-colors ${
                lang === l ? "bg-iw-purple text-white" : "text-iw-purple/60 hover:text-iw-purple"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {done ? (
        <div className="rounded-2xl border border-iw-gold/50 bg-iw-mist/60 p-8 text-center sm:p-12">
          <div className="mx-auto mb-5 h-1 w-16 rounded-full bg-iw-gold" />
          <h1 className="font-display text-balance text-3xl font-semibold uppercase tracking-[0.04em] text-iw-purple sm:text-4xl">
            {t.doneTitle}
          </h1>
          <p className="font-sans mx-auto mt-5 max-w-md text-lg leading-relaxed text-iw-purple/85">
            {t.done1}
          </p>
          <p className="font-sans mx-auto mt-4 max-w-md text-lg leading-relaxed text-iw-purple/85">
            {t.done2}
          </p>
          <p className="font-display mt-8 text-xl font-light italic text-iw-purple">{t.motto}</p>
          <Link
            href="/"
            className="font-accent mt-8 inline-flex min-h-12 items-center justify-center rounded-sm bg-iw-gold px-8 text-sm font-bold uppercase tracking-widest text-iw-purple no-underline hover:brightness-105"
          >
            {t.home}
          </Link>
        </div>
      ) : (
        <>
          <header className={`mb-8 text-center sm:mb-10 ${step > 1 ? "hidden sm:block" : ""}`}>
            <p className="font-accent text-xs font-bold uppercase tracking-[0.3em] text-iw-gold">
              {t.eyebrow}
            </p>
            <h1 className="font-display mt-3 text-balance text-3xl font-semibold uppercase leading-tight tracking-[0.04em] text-iw-purple sm:text-5xl">
              {t.title}
            </h1>
            <p className="font-sans mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-iw-purple/80 sm:mt-5 sm:text-[17px]">
              {t.intro1}
            </p>
            <p className="font-sans mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-iw-purple/80 sm:mt-3 sm:text-[17px]">
              {t.intro2}
            </p>
          </header>

          <ol ref={progressRef} className="mb-3 grid scroll-mt-24 grid-cols-3 gap-2" aria-label={t.stageOf(step)}>
            {t.steps.map((s, i) => {
              const n = i + 1;
              return (
                <li key={s}>
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      n <= step ? "bg-iw-gold" : "bg-iw-purple/10"
                    }`}
                  />
                  <p
                    className={`font-accent mt-2 text-[10px] font-bold uppercase tracking-[0.14em] sm:text-[11px] ${
                      n === step ? "text-iw-purple" : "text-iw-purple/40"
                    }`}
                  >
                    {n}. {s}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="font-sans mb-6 text-right text-xs text-iw-purple/50">{t.required}</p>

          <form
            onSubmit={submit}
            noValidate
            className="rounded-2xl border border-iw-purple/10 bg-white p-5 shadow-[0_20px_50px_-30px_rgba(75,36,106,0.35)] sm:p-8"
          >
            <input
              type="text"
              name="website"
              value={f.website}
              onChange={(e) => set("website", e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            {step === 1 ? (
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={t.firstName} required>
                    <input
                      className={`${input} ${border(false)}`}
                      value={f.firstName}
                      onChange={(e) => set("firstName", e.target.value)}
                      autoComplete="given-name"
                    />
                  </Field>
                  <Field label={t.lastName} required>
                    <input
                      className={`${input} ${border(false)}`}
                      value={f.lastName}
                      onChange={(e) => set("lastName", e.target.value)}
                      autoComplete="family-name"
                    />
                  </Field>
                </div>
                <Field label={t.email} required>
                  <input
                    type="email"
                    inputMode="email"
                    className={`${input} ${border(false)}`}
                    value={f.email}
                    onChange={(e) => set("email", e.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </Field>
                <Field label={t.whatsapp} optional optionalText={t.optional}>
                  <div className="flex gap-2">
                    <Combobox
                      className="w-[7.5rem] shrink-0"
                      options={dialOptions}
                      value={f.dial}
                      onChange={(v) => set("dial", v)}
                      placeholder="+"
                      buttonLabel={`${dial?.flag ?? ""} ${dial?.dial ?? ""}`}
                      searchPlaceholder={t.countrySearch}
                      noMatch={t.noMatch}
                    />
                    <input
                      type="tel"
                      inputMode="tel"
                      className={`${input} ${border(false)}`}
                      value={f.whatsapp}
                      onChange={(e) => set("whatsapp", e.target.value)}
                      autoComplete="tel-national"
                      placeholder="6XX XXX XXX"
                    />
                  </div>
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={t.country} required>
                    <Combobox
                      options={countryOptions}
                      value={f.country}
                      onChange={(v) => set("country", v)}
                      placeholder={t.select}
                      searchPlaceholder={t.countrySearch}
                      noMatch={t.noMatch}
                    />
                  </Field>
                  <Field label={t.city} required>
                    <input
                      className={`${input} ${border(false)}`}
                      value={f.city}
                      onChange={(e) => set("city", e.target.value)}
                      autoComplete="address-level2"
                    />
                  </Field>
                </div>
                <Field label={t.age} optional optionalText={t.optional}>
                  <Chips
                    options={AGE_RANGES}
                    lang={lang}
                    value={f.age ? [f.age] : []}
                    onChange={(v) => set("age", v[0] ?? "")}
                  />
                </Field>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-8">
                <Field label={t.interests} required>
                  <p className="font-sans mb-3 text-sm text-iw-purple/55">{t.chooseMany}</p>
                  <div className="space-y-2.5" role="group">
                    {INTERESTS.map((o) => {
                      const on = f.interests.includes(o.key);
                      return (
                        <button
                          key={o.key}
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          onClick={() =>
                            set(
                              "interests",
                              on ? f.interests.filter((k) => k !== o.key) : [...f.interests, o.key],
                            )
                          }
                          className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                            on
                              ? "border-iw-purple bg-iw-purple text-white"
                              : "border-iw-purple/20 bg-white hover:border-iw-gold"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                              on ? "border-iw-gold bg-iw-gold text-iw-purple" : "border-iw-purple/30"
                            }`}
                            aria-hidden
                          >
                            {on ? "✓" : ""}
                          </span>
                          <span>
                            <span className="font-accent block text-sm font-extrabold uppercase tracking-[0.14em]">
                              {o.label[lang]}
                            </span>
                            <span className={`font-sans mt-1 block text-[15px] leading-snug ${on ? "text-white/80" : "text-iw-purple/70"}`}>
                              {o.hint?.[lang]}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </Field>
                <Field label={t.season} optional optionalText={t.optional}>
                  <Chips
                    options={SEASONS}
                    lang={lang}
                    value={f.season ? [f.season] : []}
                    onChange={(v) => set("season", v[0] ?? "")}
                  />
                </Field>
                <Field label={t.engagement} optional optionalText={t.optional}>
                  <p className="font-sans mb-3 text-sm text-iw-purple/55">{t.chooseMany}</p>
                  <Chips
                    multi
                    options={ENGAGEMENT}
                    lang={lang}
                    value={f.engagement}
                    onChange={(v) => set("engagement", v)}
                  />
                </Field>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-8">
                <Field label={t.language} required>
                  <Chips
                    options={LANGUAGES}
                    lang={lang}
                    value={f.language ? [f.language] : []}
                    onChange={(v) => set("language", v[0] ?? "")}
                  />
                </Field>
                <Field label={t.source} optional optionalText={t.optional}>
                  <Chips
                    options={SOURCES}
                    lang={lang}
                    value={f.source ? [f.source] : []}
                    onChange={(v) => set("source", v[0] ?? "")}
                  />
                </Field>
                <div className="space-y-4 rounded-xl bg-iw-mist/60 p-4 sm:p-5">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={f.consentEmail}
                      onChange={(e) => set("consentEmail", e.target.checked)}
                      className="mt-1 size-5 shrink-0 accent-iw-purple"
                    />
                    <span className="font-sans text-[15px] leading-snug text-iw-purple">
                      {t.consentEmail} <span className="text-iw-gold">*</span>
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={f.consentWhatsapp}
                      onChange={(e) => set("consentWhatsapp", e.target.checked)}
                      className="mt-1 size-5 shrink-0 accent-iw-purple"
                    />
                    <span className="font-sans text-[15px] leading-snug text-iw-purple">
                      {t.consentWhatsapp}
                    </span>
                  </label>
                  <p className="font-sans text-[13px] leading-relaxed text-iw-purple/65">
                    {t.privacyPre}{" "}
                    <Link href="/privacy" target="_blank" className="font-semibold">
                      {t.privacyLink}
                    </Link>
                    {t.privacyPost}
                  </p>
                </div>
              </div>
            ) : null}

            {error ? (
              <p role="alert" className="font-sans mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStep((s) => s - 1);
                    toForm();
                  }}
                  className="font-accent min-h-12 rounded-sm px-6 text-sm font-bold uppercase tracking-widest text-iw-purple/70 hover:text-iw-purple"
                >
                  ← {t.back}
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                disabled={busy}
                className="font-accent min-h-12 rounded-sm bg-iw-gold px-8 text-sm font-bold uppercase tracking-widest text-iw-purple transition-[filter] hover:brightness-105 disabled:opacity-60"
              >
                {step < 3 ? `${t.next} →` : busy ? t.submitting : t.submit}
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
