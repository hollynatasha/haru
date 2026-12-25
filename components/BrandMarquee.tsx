"use client";

import { useState } from "react";

export type Brand = {
  name: string;
  logoSrc?: string;
  logoWide?: boolean;
  /** What the company is, e.g. "AI model". Not a claim about the work. */
  sector?: string;
};

function Chip({ brand }: { brand: Brand }) {
  const [ok, setOk] = useState(Boolean(brand.logoSrc));

  return (
    <div className="group/chip flex shrink-0 items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition-colors hover:border-jacarta/50">
      <div
        className={`flex h-12 items-center justify-center ${
          brand.logoWide ? "w-24" : "w-12"
        }`}
      >
        {brand.logoSrc && ok ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={brand.logoSrc}
            alt={brand.name}
            onError={() => setOk(false)}
            loading="lazy"
            className="h-full w-full object-contain opacity-70 grayscale transition duration-300 group-hover/chip:opacity-100 group-hover/chip:grayscale-0"
          />
        ) : (
          <span className="font-display text-lg uppercase text-jacarta">
            {brand.name.slice(0, 2)}
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.16em] text-black-coffee">
          {brand.name}
        </p>
        {brand.sector && (
          <p className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-black-coffee/45">
            {brand.sector}
          </p>
        )}
      </div>
    </div>
  );
}

function Row({
  brands,
  reverse,
  speed,
}: {
  brands: Brand[];
  reverse?: boolean;
  speed: number;
}) {
  return (
    <div className="group flex gap-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      {/* Two identical tracks: the second covers the gap as the first scrolls out. */}
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={`flex shrink-0 gap-4 ${
            reverse ? "animate-marquee-reverse" : "animate-marquee"
          } group-hover:[animation-play-state:paused] motion-reduce:animate-none`}
          style={{ animationDuration: `${speed}s` }}
        >
          {brands.map((b) => (
            <Chip key={`${copy}-${b.name}`} brand={b} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function BrandMarquee({ brands }: { brands: Brand[] }) {
  // Both rows carry every brand, the second reversed: with only a handful of
  // logos, splitting them makes the repeat obvious within one screen.
  const second = [...brands].reverse();

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
          worked with
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-black-coffee/45">
          {brands.length} brands
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <Row brands={brands} speed={52} />
        <Row brands={second} speed={64} reverse />
      </div>
    </div>
  );
}
