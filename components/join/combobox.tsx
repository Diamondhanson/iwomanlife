"use client";

import { useId, useMemo, useRef, useState } from "react";

export type ComboOption = { value: string; label: string; search?: string };

/** Searchable select. Large tap targets, works with touch and keyboard. */
export function Combobox({
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder,
  noMatch,
  className = "",
  buttonLabel,
  invalid,
}: {
  options: ComboOption[];
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  searchPlaceholder: string;
  noMatch: string;
  className?: string;
  /** Overrides the text shown on the closed button (e.g. compact dial code). */
  buttonLabel?: string;
  invalid?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = options.find((o) => o.value === value);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return options;
    return options.filter((o) => (o.search ?? o.label).toLowerCase().includes(s));
  }, [options, q]);

  function pick(o: ComboOption) {
    onChange(o.value);
    setOpen(false);
    setQ("");
  }

  return (
    <div
      className={`relative ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => {
          setOpen((o) => !o);
          setActive(0);
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
        className={`flex min-h-12 w-full items-center justify-between gap-2 rounded-lg border bg-white px-4 py-3 text-left font-sans text-base text-iw-purple transition-colors focus:border-iw-gold focus:outline-none focus:ring-2 focus:ring-iw-gold/40 ${
          invalid ? "border-red-400" : "border-iw-purple/20"
        }`}
      >
        <span className={selected || buttonLabel ? "truncate" : "truncate text-iw-purple/40"}>
          {buttonLabel ?? selected?.label ?? placeholder}
        </span>
        <span className="shrink-0 text-iw-purple/50" aria-hidden>
          ▾
        </span>
      </button>
      {open ? (
        <div className="absolute left-0 right-0 z-30 mt-1 min-w-[16rem] overflow-hidden rounded-lg border border-iw-purple/15 bg-white shadow-[0_16px_40px_-12px_rgba(75,36,106,0.35)]">
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, list.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                if (list[active]) pick(list[active]);
              } else if (e.key === "Escape") {
                setOpen(false);
              }
            }}
            placeholder={searchPlaceholder}
            className="w-full border-b border-iw-purple/10 px-4 py-3 font-sans text-base text-iw-purple outline-none placeholder:text-iw-purple/40"
            autoComplete="off"
          />
          <ul id={`${id}-list`} role="listbox" className="max-h-60 overflow-y-auto py-1">
            {list.length === 0 ? (
              <li className="px-4 py-3 font-sans text-sm text-iw-purple/50">{noMatch}</li>
            ) : (
              list.map((o, i) => (
                <li
                  key={o.value}
                  role="option"
                  aria-selected={o.value === value}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(o)}
                  className={`cursor-pointer px-4 py-3 font-sans text-base text-iw-purple ${
                    i === active ? "bg-iw-mist" : ""
                  } ${o.value === value ? "font-semibold" : ""}`}
                >
                  {o.label}
                </li>
              ))
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
