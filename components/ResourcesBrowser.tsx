"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GuideCard } from "./GuideCard";
import { ALL_CATEGORIES, LATEST_COUNT, STARTER_SLUGS } from "@/lib/guide-meta";
import { LessonPath } from "./LessonPath";

export type BrowserGuide = {
  slug: string;
  category: string;
  title: string;
  description: string;
  readMinutes: number;
  publishedAt: string;
};

function SectionLabel({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif italic text-3xl sm:text-4xl text-black-coffee">
        {title}
        <span className="text-jacarta">.</span>
      </h2>
    </div>
  );
}

/** Full-bleed colour band, so the three sections read as separate shelves. */
function Band({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <section className={`-mx-6 px-6 py-16 sm:py-20 ${bg}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function ResourcesBrowser({ guides }: { guides: BrowserGuide[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(ALL_CATEGORIES);
  const inputRef = useRef<HTMLInputElement>(null);

  // "/" focuses search the way it does in docs sites, unless already typing.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = document.activeElement;
      const typing =
        el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape" && typing) inputRef.current?.blur();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const categories = useMemo(() => {
    const seen = new Map<string, number>();
    for (const g of guides) seen.set(g.category, (seen.get(g.category) ?? 0) + 1);
    return [...seen.entries()].sort((a, b) => b[1] - a[1]);
  }, [guides]);

  const byNewest = useMemo(
    () =>
      [...guides].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [guides],
  );

  const q = query.trim().toLowerCase();
  const filtering = q.length > 0 || category !== ALL_CATEGORIES;

  const matches = useMemo(
    () =>
      byNewest.filter((g) => {
        if (category !== ALL_CATEGORIES && g.category !== category) return false;
        if (!q) return true;
        return (
          g.title.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.slug.includes(q)
        );
      }),
    [byNewest, category, q],
  );

  const starters = STARTER_SLUGS.map((s) =>
    guides.find((g) => g.slug === s),
  ).filter((g): g is BrowserGuide => Boolean(g));
  const starterSlugs = new Set(starters.map((g) => g.slug));

  const latest = byNewest
    .filter((g) => !starterSlugs.has(g.slug))
    .slice(0, LATEST_COUNT);
  const latestSlugs = new Set(latest.map((g) => g.slug));

  const rest = byNewest.filter(
    (g) => !starterSlugs.has(g.slug) && !latestSlugs.has(g.slug),
  );

  return (
    <>
      <div className="sticky top-0 z-30 -mx-6 mb-14 border-y border-line bg-cream-deep/85 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex shrink-0 items-center">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
              className="pointer-events-none absolute left-4 text-black-coffee/40"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="m20 20-3.5-3.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari panduan, prompt, tool…"
              aria-label="Cari panduan"
              className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm text-black-coffee placeholder:text-black-coffee/40 outline-none transition-colors focus:border-jacarta lg:w-80"
            />
            <kbd className="pointer-events-none absolute right-4 hidden font-mono text-[10px] text-black-coffee/35 lg:block">
              /
            </kbd>
          </label>

          <div className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            {[[ALL_CATEGORIES, guides.length] as const, ...categories].map(
              ([name, count]) => {
                const active = category === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setCategory(name)}
                    aria-pressed={active}
                    className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? "border-jacarta bg-jacarta text-cream"
                        : "border-line bg-white text-black-coffee/70 hover:border-jacarta hover:text-jacarta"
                    }`}
                  >
                    {name}{" "}
                    <span className={active ? "text-cream/60" : "text-black-coffee/35"}>
                      {count}
                    </span>
                  </button>
                );
              },
            )}
          </div>
        </div>
      </div>

      <div>
        <AnimatePresence mode="wait" initial={false}>
          {filtering ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="mx-auto max-w-6xl"
            >
              <p className="mb-8 font-serif italic text-base text-black-coffee/70">
                {matches.length === 0
                  ? "Nggak ada yang cocok."
                  : `${matches.length} panduan cocok`}
                {q && <> buat &ldquo;{query.trim()}&rdquo;</>}
                {category !== ALL_CATEGORIES && <> di {category}</>}.
              </p>

              {matches.length === 0 ? (
                <div className="rounded-xl border border-dashed border-line bg-white/60 p-12 text-center">
                  <p className="font-serif italic text-xl text-black-coffee/70">
                    Coba kata lain, atau reset filternya.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCategory(ALL_CATEGORIES);
                    }}
                    className="mt-6 rounded-full bg-jacarta px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream transition-colors hover:bg-black-coffee"
                  >
                    Reset filter
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {matches.map((g) => (
                    <GuideCard key={g.slug} {...g} />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="curated"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Band bg="bg-cream-deep bg-grain">
                <LessonPath />
              </Band>

              <Band bg="bg-cream bg-grain">
                <SectionLabel
                  eyebrow="lanjutannya"
                  title="Tiga panduan buat yang baru"
                />
                <div className="grid gap-6 lg:grid-cols-3">
                  {starters.map((g, i) => (
                    <GuideCard
                      key={g.slug}
                      {...g}
                      size="feature"
                      badge={`Mulai 0${i + 1}`}
                    />
                  ))}
                </div>
              </Band>

              <Band bg="bg-cream-deep bg-grain">
                <SectionLabel eyebrow="terbaru" title="Yang baru ditulis" />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {latest.map((g, i) => (
                    <GuideCard
                      key={g.slug}
                      {...g}
                      badge={i < 3 ? "Baru" : undefined}
                    />
                  ))}
                </div>
              </Band>

              <Band bg="bg-[#ece4f8] bg-grain">
                <SectionLabel
                  eyebrow={`arsip · ${rest.length} panduan`}
                  title="Semua sisanya"
                />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((g) => (
                    <GuideCard key={g.slug} {...g} />
                  ))}
                </div>
              </Band>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
