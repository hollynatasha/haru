"use client";

import { useEffect, useState } from "react";

import { BUILT_FIGURES } from "./figures/configs";

/**
 * Small interactive figures for the chapters. Each one explains a single idea
 * by letting the reader move it, not by describing it again in prose.
 *
 * House rules: brand palette only, no library, every figure keyboard-reachable,
 * and each is inert (but still legible) under prefers-reduced-motion.
 */

function useReducedMotion() {
  // Lazy initialiser rather than a setState in the effect: the first value is
  // known synchronously on the client, and the effect only tracks changes.
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function Figure({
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

/* ---------------------------------------------------- 01 · next-word guess */

const GUESSES: Record<string, { word: string; pct: number }[]> = {
  "Aku mau pesen": [
    { word: "tiket", pct: 41 },
    { word: "makanan", pct: 28 },
    { word: "kopi", pct: 17 },
    { word: "ojek", pct: 9 },
  ],
  "Besok aku ada": [
    { word: "kelas", pct: 38 },
    { word: "rapat", pct: 26 },
    { word: "ujian", pct: 21 },
    { word: "acara", pct: 10 },
  ],
  "Tolong rapihin": [
    { word: "tulisannya", pct: 44 },
    { word: "datanya", pct: 24 },
    { word: "kodenya", pct: 18 },
    { word: "slidenya", pct: 8 },
  ],
};

export function NextWord() {
  const prompts = Object.keys(GUESSES);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const prompt = prompts[i];
  const options = GUESSES[prompt];

  return (
    <Figure caption="Klik salah satu. Dia nggak milih yang bener, dia milih yang paling sering ketemu.">
      <div className="flex flex-wrap items-center gap-2">
        {prompts.map((p, k) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              setI(k);
              setPicked(null);
            }}
            className={`rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
              i === k
                ? "bg-jacarta text-cream"
                : "border border-line text-black-coffee/55 hover:border-jacarta hover:text-jacarta"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <p className="mt-6 text-lg text-black-coffee sm:text-xl">
        {prompt}{" "}
        <span
          className={`inline-block min-w-[6ch] border-b-2 pb-0.5 transition-colors ${
            picked
              ? "border-jacarta font-semibold text-jacarta"
              : "border-dashed border-black-coffee/25 text-black-coffee/25"
          }`}
        >
          {picked ?? "…"}
        </span>
      </p>

      <div className="mt-6 space-y-2">
        {options.map((o) => (
          <button
            key={o.word}
            type="button"
            onClick={() => setPicked(o.word)}
            className="group/row flex w-full items-center gap-3 text-left"
          >
            <span
              className={`w-24 shrink-0 text-sm transition-colors ${
                picked === o.word
                  ? "font-semibold text-jacarta"
                  : "text-black-coffee/70 group-hover/row:text-jacarta"
              }`}
            >
              {o.word}
            </span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-line/70">
              <span
                className={`block h-full rounded-full transition-all duration-500 ${
                  picked === o.word ? "bg-jacarta" : "bg-jacarta/35"
                }`}
                style={{ width: `${o.pct}%` }}
              />
            </span>
            <span className="w-10 shrink-0 text-right font-mono text-[11px] text-black-coffee/45">
              {o.pct}%
            </span>
          </button>
        ))}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------ 01 · model → agent ladder */

const LADDER = [
  {
    key: "model",
    label: "Model",
    line: "Nebak kata berikutnya. Itu doang.",
    can: ["Ngarang kalimat"],
    cant: ["Buka browser", "Baca file kamu", "Inget kemarin"],
  },
  {
    key: "chatbot",
    label: "Chatbot",
    line: "Model plus kotak chat dan riwayat obrolan.",
    can: ["Ngarang kalimat", "Inget obrolan ini"],
    cant: ["Buka browser", "Ngedit file kamu"],
  },
  {
    key: "agent",
    label: "Agent",
    line: "Chatbot yang dikasih tangan.",
    can: ["Ngarang kalimat", "Inget obrolan ini", "Buka browser", "Ngedit file kamu"],
    cant: [],
  },
];

export function Ladder() {
  const [i, setI] = useState(0);
  const step = LADDER[i];

  return (
    <Figure caption="Geser ke kanan, tangannya nambah. Otaknya sama.">
      <div className="flex gap-2">
        {LADDER.map((s, k) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setI(k)}
            aria-pressed={i === k}
            className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
              i === k
                ? "border-jacarta bg-jacarta text-cream"
                : "border-line text-black-coffee/55 hover:border-jacarta hover:text-jacarta"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-base text-black-coffee/80">{step.line}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-jacarta">
            bisa
          </p>
          <div className="mt-3 space-y-2">
            {step.can.map((c) => (
              <p key={c} className="flex items-center gap-2 text-sm text-black-coffee">
                <span className="text-jacarta">✓</span>
                {c}
              </p>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-white p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-black-coffee/40">
            nggak bisa
          </p>
          <div className="mt-3 space-y-2">
            {step.cant.length ? (
              step.cant.map((c) => (
                <p
                  key={c}
                  className="flex items-center gap-2 text-sm text-black-coffee/40"
                >
                  <span>✕</span>
                  {c}
                </p>
              ))
            ) : (
              <p className="text-sm text-black-coffee/40">
                Makanya ini yang bikin deg-degan.
              </p>
            )}
          </div>
        </div>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------- 02 · vague vs specific */

export function VagueVsSharp() {
  const [sharp, setSharp] = useState(false);
  const reduced = useReducedMotion();

  const out = sharp
    ? [
        "Dapur kecil, lagi masak telur, teks: \"5 menit aja\"",
        "Tangan motong bawang, teks: \"nggak usah rapi\"",
        "Piring jadi, teks: \"udah, makan.\"",
      ]
    : [
        "Caption 1: Masak hari ini 🍳✨ #masak #resep #foodie",
        "Caption 2: Yuk cobain resep simpel ini! Dijamin enak 😍",
        "Caption 3: Hari ini aku masak. Semoga kalian suka ya!",
      ];

  return (
    <Figure caption="Prompt yang sama panjangnya. Yang satu nyebut batasnya.">
      <button
        type="button"
        onClick={() => setSharp((v) => !v)}
        className="flex w-full items-center gap-3 rounded-xl border border-line bg-white p-4 text-left transition-colors hover:border-jacarta"
      >
        <span
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
            sharp ? "bg-jacarta" : "bg-line"
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm ${
              reduced ? "" : "transition-transform"
            } ${sharp ? "translate-x-[22px]" : "translate-x-0.5"}`}
          />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-black-coffee/40">
            prompt
          </span>
          <span className="mt-1 block text-sm text-black-coffee">
            {sharp
              ? "\"Tiga caption buat reels masak, maksimal 15 kata, nada santai, jangan pakai emoji\""
              : "\"Bikinin caption\""}
          </span>
        </span>
      </button>

      <div className="mt-4 space-y-2">
        {out.map((o, k) => (
          <p
            key={o}
            style={reduced ? undefined : { transitionDelay: `${k * 60}ms` }}
            className={`rounded-lg bg-white px-4 py-3 text-sm transition-colors ${
              sharp ? "text-black-coffee" : "text-black-coffee/50"
            }`}
          >
            {o}
          </p>
        ))}
      </div>
    </Figure>
  );
}

/* ---------------------------------------------------- 03 · context window */

const PILES = [
  { key: "esai", label: "Esai kamu", size: 12, useful: true },
  { key: "rubrik", label: "Rubrik tugas", size: 6, useful: true },
  { key: "bab3", label: "Bab 3 doang", size: 9, useful: true },
  { key: "buku", label: "Buku 400 halaman", size: 46, useful: false },
  { key: "chat", label: "Chat lama 3 bulan", size: 22, useful: false },
  { key: "pdf", label: "10 PDF sekaligus", size: 38, useful: false },
];

export function ContextDesk() {
  const [on, setOn] = useState<string[]>(["esai", "rubrik"]);
  const used = PILES.filter((p) => on.includes(p.key)).reduce(
    (a, p) => a + p.size,
    0,
  );
  const noise = PILES.filter((p) => on.includes(p.key) && !p.useful).reduce(
    (a, p) => a + p.size,
    0,
  );
  const full = Math.min(used, 100);
  const state =
    full > 85 ? "penuh" : noise > used / 2 ? "berisik" : full > 55 ? "lumayan" : "lega";

  return (
    <Figure caption="Nyalain-matiin bahannya. Yang kepake naikin sinyal, yang nggak cuma makan tempat.">
      <div className="flex flex-wrap gap-2">
        {PILES.map((p) => {
          const active = on.includes(p.key);
          return (
            <button
              key={p.key}
              type="button"
              aria-pressed={active}
              onClick={() =>
                setOn((cur) =>
                  cur.includes(p.key)
                    ? cur.filter((x) => x !== p.key)
                    : [...cur, p.key],
                )
              }
              className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors ${
                active
                  ? p.useful
                    ? "border-jacarta bg-jacarta text-cream"
                    : "border-blush-deep bg-blush-deep text-white"
                  : "border-line text-black-coffee/55 hover:border-jacarta hover:text-jacarta"
              }`}
            >
              {active ? "−" : "+"} {p.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-black-coffee/40">
            meja kerjanya
          </p>
          <p className="font-mono text-[11px] text-black-coffee/55">
            {full}% &middot; {state}
          </p>
        </div>
        <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-line/70">
          {PILES.filter((p) => on.includes(p.key)).map((p) => (
            <span
              key={p.key}
              title={p.label}
              style={{ width: `${p.size}%` }}
              className={`h-full transition-all duration-500 ${
                p.useful ? "bg-jacarta" : "bg-blush-deep/70"
              }`}
            />
          ))}
        </div>
        <p className="mt-3 text-sm text-black-coffee/70">
          {state === "lega" && "Dia tau persis mau liat ke mana."}
          {state === "lumayan" && "Masih aman. Semua yang di meja kepake."}
          {state === "berisik" &&
            "Setengah lebih isinya nggak nyambung. Jawabannya mulai ngaco di sini."}
          {state === "penuh" &&
            "Mejanya penuh. Dia mulai kelewatan hal yang kamu tulis di awal."}
        </p>
      </div>
    </Figure>
  );
}

/* --------------------------------------------- 04 · confident but made up */

const CLAIMS = [
  {
    text: "Modulus Young baja sekitar 200 GPa.",
    real: true,
    why: "Angka standar, gampang dicek di tabel mana pun.",
  },
  {
    text: "Menurut Wijaya & Pratama (2019), metode ini naik 34 persen.",
    real: false,
    why: "Nama, tahun, angka, semuanya ngepas. Papernya nggak ada.",
  },
  {
    text: "Tsinghua berdiri tahun 1911.",
    real: true,
    why: "Fakta umum yang muncul ribuan kali waktu training.",
  },
  {
    text: "Lihat dokumentasinya di docs.example.com/v4/limits.",
    real: false,
    why: "Bentuk link-nya bener. Halamannya 404.",
  },
];

export function SpotTheFake() {
  const [open, setOpen] = useState<number | null>(null);
  const [score, setScore] = useState<Record<number, boolean>>({});

  function guess(i: number, said: boolean) {
    setScore((s) => ({ ...s, [i]: said === CLAIMS[i].real }));
    setOpen(i);
  }

  const done = Object.keys(score).length;

  return (
    <Figure caption="Empat kalimat, nada yakinnya sama persis. Dua di antaranya ngarang.">
      <div className="space-y-3">
        {CLAIMS.map((c, i) => {
          const answered = i in score;
          return (
            <div
              key={c.text}
              className={`rounded-xl border bg-white p-4 transition-colors ${
                answered
                  ? c.real
                    ? "border-jacarta/40"
                    : "border-blush-deep/50"
                  : "border-line"
              }`}
            >
              <p className="text-sm leading-relaxed text-black-coffee">{c.text}</p>
              {answered ? (
                <p className="mt-3 text-[13px] leading-relaxed">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                      c.real ? "text-jacarta" : "text-blush-deep"
                    }`}
                  >
                    {c.real ? "beneran" : "ngarang"}
                  </span>
                  <span className="ml-2 text-black-coffee/65">{c.why}</span>
                </p>
              ) : (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => guess(i, true)}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-black-coffee/60 transition-colors hover:border-jacarta hover:text-jacarta"
                  >
                    Beneran
                  </button>
                  <button
                    type="button"
                    onClick={() => guess(i, false)}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-black-coffee/60 transition-colors hover:border-jacarta hover:text-jacarta"
                  >
                    Ngarang
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {done === CLAIMS.length && (
        <p className="mt-4 text-center text-sm text-black-coffee/70">
          Kena {Object.values(score).filter(Boolean).length} dari 4. Bedanya nggak
          keliatan dari nada, cuma dari ngecek.
        </p>
      )}
      <p className="sr-only">{open === null ? "" : CLAIMS[open].why}</p>
    </Figure>
  );
}

/* ------------------------------------------------- 05 · one shot vs steps */

const STAGES = ["Ambil data", "Rapihin", "Analisis", "Bikin slide"];

export function OneShotVsSteps() {
  const [mode, setMode] = useState<"sekali" | "tahap">("tahap");
  const reduced = useReducedMotion();
  // Stage 2 drifts. One-shot carries that drift all the way to the end.
  const drift = 1;

  return (
    <Figure caption="Yang melenceng di tahap dua kebawa sampai akhir, kalau nggak ada titik berhenti.">
      <div className="flex gap-2">
        {(["sekali", "tahap"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
              mode === m
                ? "border-jacarta bg-jacarta text-cream"
                : "border-line text-black-coffee/55 hover:border-jacarta hover:text-jacarta"
            }`}
          >
            {m === "sekali" ? "Satu prompt panjang" : "Berhenti tiap tahap"}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-2">
        {STAGES.map((s, k) => {
          const bad = mode === "sekali" && k >= drift;
          return (
            <div
              key={s}
              style={reduced ? undefined : { transitionDelay: `${k * 70}ms` }}
              className={`flex items-center gap-3 rounded-xl border bg-white px-4 py-3 transition-colors ${
                bad ? "border-blush-deep/40" : "border-line"
              }`}
            >
              <span className="font-mono text-[10px] text-black-coffee/35">
                {k + 1}
              </span>
              <span
                className={`flex-1 text-sm ${
                  bad ? "text-black-coffee/45" : "text-black-coffee"
                }`}
              >
                {s}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                {bad ? (
                  <span className="text-blush-deep">melenceng</span>
                ) : mode === "tahap" ? (
                  <span className="text-jacarta">dicek</span>
                ) : (
                  <span className="text-black-coffee/35">oke</span>
                )}
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-black-coffee/70">
        {mode === "sekali"
          ? "Salah arah di tahap dua, tapi kamu baru tau pas slide-nya jadi."
          : "Ketahuan di tahap dua, tiga tahap sisanya nggak kebuang."}
      </p>
    </Figure>
  );
}

/* --------------------------------------------------- 06 · what to automate */

export function WorthSaving() {
  const [freq, setFreq] = useState(3);
  const [sure, setSure] = useState(true);

  const verdict = !sure
    ? {
        label: "Jangan dulu",
        tone: "text-blush-deep",
        line: "Kalau kamu nggak bisa ngecek hasilnya bener atau nggak, kamu bukan ngotomatisin kerjaan. Kamu ngotomatisin kesalahan.",
      }
    : freq >= 5
      ? {
          label: "Jadwalin",
          tone: "text-jacarta",
          line: "Seminggu segini sering, dan isinya cuma ganti data. Ini yang layak jalan sendiri.",
        }
      : freq >= 2
        ? {
            label: "Simpen jadi skill",
            tone: "text-jacarta",
            line: "Simpen lengkap sama bahannya, biar nggak brief dari nol tiap kali.",
          }
        : {
            label: "Simpen di notes",
            tone: "text-black-coffee/70",
            line: "Belum cukup sering buat disetup macem-macem. Taro di notes dulu.",
          };

  return (
    <Figure caption="Geser seberapa sering, terus jawab jujur bagian keduanya.">
      <label className="block">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-black-coffee/40">
          seminggu berapa kali
        </span>
        <div className="mt-3 flex items-center gap-4">
          <input
            type="range"
            min={1}
            max={7}
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-jacarta"
          />
          <span className="w-10 shrink-0 text-right font-mono text-sm text-jacarta">
            {freq}×
          </span>
        </div>
      </label>

      <button
        type="button"
        onClick={() => setSure((v) => !v)}
        aria-pressed={sure}
        className="mt-5 flex w-full items-center gap-3 rounded-xl border border-line bg-white p-4 text-left transition-colors hover:border-jacarta"
      >
        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[11px] ${
            sure
              ? "border-jacarta bg-jacarta text-cream"
              : "border-line text-transparent"
          }`}
        >
          ✓
        </span>
        <span className="text-sm text-black-coffee">
          Aku bisa ngecek sendiri hasilnya bener atau nggak
        </span>
      </button>

      <div className="mt-5 rounded-xl bg-white p-4">
        <p
          className={`font-mono text-[10px] uppercase tracking-[0.16em] ${verdict.tone}`}
        >
          {verdict.label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-black-coffee/75">
          {verdict.line}
        </p>
      </div>
    </Figure>
  );
}

export const LESSON_FIGURES: Record<string, React.ComponentType> = {
  // Hand-built, kept because the chapters still reference them.
  "next-word": NextWord,
  ladder: Ladder,
  "vague-vs-sharp": VagueVsSharp,
  "context-desk": ContextDesk,
  "spot-the-fake": SpotTheFake,
  "one-shot-vs-steps": OneShotVsSteps,
  "worth-saving": WorthSaving,
  // Data-configured over the seven primitives.
  ...BUILT_FIGURES,
};
