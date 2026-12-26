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

/** Shelf separator. White throughout, so a hairline does the dividing. */
function Band({ children, first }: { children: React.ReactNode; first?: boolean }) {
  return (
    <section
      className={`-mx-6 bg-white px-6 pb-16 sm:pb-20 ${
        first ? "pt-4" : "mt-4 border-t border-line pt-16 sm:pt-20"
      }`}
    >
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
      <div className="sticky top-0 z-30 -mx-6 mb-14 border-b border-line bg-white/92 px-6 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-4">
          <label className="relative flex min-w-0 flex-1 items-center sm:max-w-xs">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
              className="pointer-events-none absolute left-0 text-black-coffee/35"
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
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
              placeholder="Cari"
              aria-label="Cari panduan"
              className="w-full bg-transparent py-1.5 pl-6 pr-2 text-sm text-black-coffee placeholder:text-black-coffee/35 outline-none"
            />
          </label>

          {/* A select, not a pill row: seven categories as chips wrapped to two
              lines was louder than the grid it sits above. */}
          <div className="relative ml-auto shrink-0">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Saring kategori"
              className="cursor-pointer appearance-none bg-transparent py-1.5 pl-2 pr-6 text-right font-mono text-[11px] uppercase tracking-[0.16em] text-black-coffee/60 outline-none transition-colors hover:text-jacarta"
            >
              <option value={ALL_CATEGORIES}>
                Semua ({guides.length})
              </option>
              {categories.map(([name, count]) => (
                <option key={name} value={name}>
                  {name.toLowerCase()} ({count})
                </option>
              ))}
            </select>
            <span
              aria-hidden
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-black-coffee/40"
            >
              ▾
            </span>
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
              <Band first>
                <LessonPath />
              </Band>

              <Band>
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

              <Band>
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

              <Band>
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
