"use client";

import { useState } from "react";

/**
 * Seven interactive primitives that every lesson figure is built from.
 *
 * The chapters asked for ~50 distinct figures. They collapse into these shapes,
 * so each is written once and configured with data rather than reimplemented.
 * House rules: brand palette, keyboard-reachable, no library, and legible
 * before anything has been clicked.
 */

export function Frame({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-10 -mx-2 sm:mx-0">
      <div className="rounded-2xl border border-line bg-[#fbfaf8] p-5 sm:p-7">
        {children}
      </div>
      <figcaption className="mt-3 text-center font-mono text-[11px] leading-relaxed text-black-coffee/45">
        {caption}
      </figcaption>
    </figure>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-black-coffee/40">
      {children}
    </p>
  );
}

/* ------------------------------------------------------------ 1 · toggles */

export type ToggleItem = {
  key: string;
  label: string;
  weight?: number;
  good?: boolean;
  effect?: string;
};

export function ToggleSet({
  caption,
  eyebrow,
  items,
  initial,
  meterLabel,
  verdicts,
  outputTitle,
}: {
  caption: string;
  eyebrow: string;
  items: ToggleItem[];
  initial?: string[];
  meterLabel?: string;
  verdicts?: { atOrAbove: number; text: string; tone?: "ok" | "warn" }[];
  outputTitle?: string;
}) {
  const [on, setOn] = useState<string[]>(initial ?? []);
  const live = items.filter((i) => on.includes(i.key));
  const total = live.reduce((a, i) => a + (i.weight ?? 0), 0);
  const metered = items.some((i) => i.weight !== undefined);
  const verdict = verdicts
    ? [...verdicts].reverse().find((v) => total >= v.atOrAbove)
    : undefined;

  return (
    <Frame caption={caption}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((i) => {
          const active = on.includes(i.key);
          const noisy = active && i.good === false;
          return (
            <button
              key={i.key}
              type="button"
              aria-pressed={active}
              onClick={() =>
                setOn((cur) =>
                  cur.includes(i.key)
                    ? cur.filter((x) => x !== i.key)
                    : [...cur, i.key],
                )
              }
              className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors ${
                active
                  ? noisy
                    ? "border-blush-deep bg-blush-deep text-white"
                    : "border-jacarta bg-jacarta text-cream"
                  : "border-line bg-white text-black-coffee/55 hover:border-jacarta hover:text-jacarta"
              }`}
            >
              {active ? "−" : "+"} {i.label}
            </button>
          );
        })}
      </div>

      {metered ? (
        <div className="mt-6">
          <div className="flex items-baseline justify-between">
            <Eyebrow>{meterLabel ?? "kepenuhan"}</Eyebrow>
            <p className="font-mono text-[11px] text-black-coffee/55">
              {Math.min(total, 100)}%
            </p>
          </div>
          <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-line/70">
            {live.map((i) => (
              <span
                key={i.key}
                title={i.label}
                style={{ width: `${i.weight ?? 0}%` }}
                className={`h-full transition-all duration-500 ${
                  i.good === false ? "bg-blush-deep/70" : "bg-jacarta"
                }`}
              />
            ))}
          </div>
          {verdict && (
            <p
              className={`mt-3 text-sm leading-relaxed ${
                verdict.tone === "warn"
                  ? "text-blush-deep"
                  : "text-black-coffee/70"
              }`}
            >
              {verdict.text}
            </p>
          )}
        </div>
      ) : (
        <div className="mt-5 rounded-xl bg-white p-4">
          <Eyebrow>{outputTitle ?? "jadinya"}</Eyebrow>
          <div className="mt-3 space-y-2">
            {live.length === 0 ? (
              <p className="text-sm text-black-coffee/40">
                Belum ada yang dinyalain.
              </p>
            ) : (
              live.map((i) => (
                <p
                  key={i.key}
                  className="flex gap-2 text-sm leading-relaxed text-black-coffee/80"
                >
                  <span
                    className={
                      i.good === false ? "text-blush-deep" : "text-jacarta"
                    }
                  >
                    {i.good === false ? "!" : "✓"}
                  </span>
                  {i.effect ?? i.label}
                </p>
              ))
            )}
          </div>
        </div>
      )}
    </Frame>
  );
}

/* --------------------------------------------------------------- 2 · tabs */

export function Tabs({
  caption,
  tabs,
}: {
  caption: string;
  tabs: {
    key: string;
    label: string;
    lead?: string;
    lines: string[];
    tone?: "ok" | "warn";
  }[];
}) {
  const [i, setI] = useState(0);
  const t = tabs[i];

  return (
    <Frame caption={caption}>
      <div className="flex flex-wrap gap-2">
        {tabs.map((x, k) => (
          <button
            key={x.key}
            type="button"
            aria-pressed={i === k}
            onClick={() => setI(k)}
            className={`rounded-xl border px-3 py-2 text-[13px] font-semibold transition-colors ${
              i === k
                ? "border-jacarta bg-jacarta text-cream"
                : "border-line bg-white text-black-coffee/55 hover:border-jacarta hover:text-jacarta"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>
      {t.lead && (
        <p className="mt-5 text-base leading-relaxed text-black-coffee/80">
          {t.lead}
        </p>
      )}
      <div className="mt-4 space-y-2">
        {t.lines.map((l, k) => (
          <p
            key={k}
            className={`rounded-lg bg-white px-4 py-3 text-sm leading-relaxed ${
              t.tone === "warn" ? "text-black-coffee/50" : "text-black-coffee/85"
            }`}
          >
            {l}
          </p>
        ))}
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------ 3 · stepper */

export function Stepper({
  caption,
  steps,
}: {
  caption: string;
  steps: { label: string; title: string; lines: string[] }[];
}) {
  const [i, setI] = useState(0);
  const s = steps[i];

  return (
    <Frame caption={caption}>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setI((v) => Math.max(0, v - 1))}
          disabled={i === 0}
          aria-label="Sebelumnya"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-black-coffee/60 transition-colors enabled:hover:border-jacarta enabled:hover:text-jacarta disabled:opacity-30"
        >
          {"‹"}
        </button>
        <div className="flex flex-1 gap-1.5">
          {steps.map((_, k) => (
            <span
              key={k}
              className={`h-1 flex-1 rounded-full transition-colors ${
                k <= i ? "bg-jacarta" : "bg-line"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setI((v) => Math.min(steps.length - 1, v + 1))}
          disabled={i === steps.length - 1}
          aria-label="Berikutnya"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-black-coffee/60 transition-colors enabled:hover:border-jacarta enabled:hover:text-jacarta disabled:opacity-30"
        >
          {"›"}
        </button>
      </div>

      <div className="mt-5">
        <Eyebrow>{s.label}</Eyebrow>
        <p className="mt-2 text-base font-semibold text-black-coffee">
          {s.title}
        </p>
        <div className="mt-3 space-y-2">
          {s.lines.map((l, k) => (
            <p
              key={k}
              className="rounded-lg bg-white px-4 py-3 text-sm leading-relaxed text-black-coffee/80"
            >
              {l}
            </p>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------- 4 · sorter */

export function Sorter({
  caption,
  buckets,
  items,
}: {
  caption: string;
  buckets: { key: string; label: string }[];
  items: { text: string; answer: string; why: string }[];
}) {
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const done = Object.keys(placed).length === items.length;
  const right = items.filter((it, k) => placed[k] === it.answer).length;

  return (
    <Frame caption={caption}>
      <div className="space-y-3">
        {items.map((it, k) => {
          const pick = placed[k];
          const ok = pick === it.answer;
          return (
            <div
              key={it.text}
              className={`rounded-xl border bg-white p-4 transition-colors ${
                pick
                  ? ok
                    ? "border-jacarta/40"
                    : "border-blush-deep/50"
                  : "border-line"
              }`}
            >
              <p className="text-sm leading-relaxed text-black-coffee">
                {it.text}
              </p>
              {pick ? (
                <p className="mt-2.5 text-[13px] leading-relaxed">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                      ok ? "text-jacarta" : "text-blush-deep"
                    }`}
                  >
                    {buckets.find((b) => b.key === it.answer)?.label}
                  </span>
                  <span className="ml-2 text-black-coffee/65">{it.why}</span>
                </p>
              ) : (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {buckets.map((b) => (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => setPlaced((s) => ({ ...s, [k]: b.key }))}
                      className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.13em] text-black-coffee/60 transition-colors hover:border-jacarta hover:text-jacarta"
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {done && (
        <p className="mt-4 text-center text-sm text-black-coffee/70">
          Kena {right} dari {items.length}.
        </p>
      )}
    </Frame>
  );
}

/* ------------------------------------------------------------- 5 · slider */

export function SliderFig({
  caption,
  label,
  min,
  max,
  initial,
  unit,
  zones,
}: {
  caption: string;
  label: string;
  min: number;
  max: number;
  initial: number;
  unit?: string;
  zones: {
    atOrAbove: number;
    title: string;
    line: string;
    tone?: "ok" | "warn";
  }[];
}) {
  const [v, setV] = useState(initial);
  const zone = [...zones].reverse().find((z) => v >= z.atOrAbove) ?? zones[0];

  return (
    <Frame caption={caption}>
      <label className="block">
        <Eyebrow>{label}</Eyebrow>
        <div className="mt-3 flex items-center gap-4">
          <input
            type="range"
            min={min}
            max={max}
            value={v}
            onChange={(e) => setV(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-jacarta"
          />
          <span className="w-14 shrink-0 text-right font-mono text-sm text-jacarta">
            {v}
            {unit ?? ""}
          </span>
        </div>
      </label>
      <div className="mt-5 rounded-xl bg-white p-4">
        <p
          className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
            zone.tone === "warn" ? "text-blush-deep" : "text-jacarta"
          }`}
        >
          {zone.title}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-black-coffee/75">
          {zone.line}
        </p>
      </div>
    </Frame>
  );
}

/* -------------------------------------------------------- 6 · pick/reveal */

export function PickReveal({
  caption,
  options,
  cards,
}: {
  caption: string;
  options: [string, string];
  cards: { text: string; first: boolean; why: string }[];
}) {
  const [score, setScore] = useState<Record<number, boolean>>({});
  const done = Object.keys(score).length === cards.length;

  return (
    <Frame caption={caption}>
      <div className="space-y-3">
        {cards.map((c, i) => {
          const answered = i in score;
          return (
            <div
              key={c.text}
              className={`rounded-xl border bg-white p-4 transition-colors ${
                answered
                  ? c.first
                    ? "border-jacarta/40"
                    : "border-blush-deep/50"
                  : "border-line"
              }`}
            >
              <p className="text-sm leading-relaxed text-black-coffee">
                {c.text}
              </p>
              {answered ? (
                <p className="mt-3 text-[13px] leading-relaxed">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                      c.first ? "text-jacarta" : "text-blush-deep"
                    }`}
                  >
                    {c.first ? options[0] : options[1]}
                  </span>
                  <span className="ml-2 text-black-coffee/65">{c.why}</span>
                </p>
              ) : (
                <div className="mt-3 flex gap-2">
                  {options.map((o, k) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() =>
                        setScore((s) => ({ ...s, [i]: (k === 0) === c.first }))
                      }
                      className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-black-coffee/60 transition-colors hover:border-jacarta hover:text-jacarta"
                    >
                      {o}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {done && (
        <p className="mt-4 text-center text-sm text-black-coffee/70">
          Kena {Object.values(score).filter(Boolean).length} dari {cards.length}.
        </p>
      )}
    </Frame>
  );
}

/* ------------------------------------------------------------ 7 · compare */

export function Compare({
  caption,
  left,
  right,
  rows,
}: {
  caption: string;
  left: string;
  right: string;
  rows: { a: string; b: string }[];
}) {
  const [on, setOn] = useState(false);

  return (
    <Frame caption={caption}>
      <div className="flex gap-2">
        {[left, right].map((lbl, k) => (
          <button
            key={lbl}
            type="button"
            aria-pressed={on === (k === 1)}
            onClick={() => setOn(k === 1)}
            className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
              on === (k === 1)
                ? "border-jacarta bg-jacarta text-cream"
                : "border-line bg-white text-black-coffee/55 hover:border-jacarta hover:text-jacarta"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
      <div className="mt-5 space-y-2">
        {rows.map((r, k) => (
          <p
            key={k}
            className={`rounded-lg bg-white px-4 py-3 text-sm leading-relaxed transition-colors ${
              on ? "text-black-coffee/85" : "text-black-coffee/55"
            }`}
          >
            {on ? r.b : r.a}
          </p>
        ))}
      </div>
    </Frame>
  );
}
