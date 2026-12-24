"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GUIDE_COVERS } from "@/lib/guide-meta";

type Size = "feature" | "standard";

type Props = {
  slug: string;
  category: string;
  title: string;
  description: string;
  readMinutes: number;
  size?: Size;
  /** Mono badge in the cover's top-left, e.g. "MULAI 01" or "BARU". */
  badge?: string;
};

export function GuideCard({
  slug,
  category,
  title,
  description,
  readMinutes,
  size = "standard",
  badge,
}: Props) {
  const cover = GUIDE_COVERS[slug];
  const feature = size === "feature";

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group h-full overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-[0_20px_45px_-20px_rgba(63,42,82,0.25)]"
    >
      <Link href={`/ai-resources/${slug}`} className="flex h-full flex-col">
        <div
          /* 16:9 matches the source infographics, so covers are not cropped
             into their own headings. */
          className="relative aspect-[16/9] overflow-hidden bg-cream"
        >
          {cover && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={cover}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          {badge && (
            <span className="absolute left-4 top-4 rounded-full bg-black-coffee/85 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
              {badge}
            </span>
          )}
        </div>

        <div className={`flex flex-1 flex-col ${feature ? "p-7" : "p-6"}`}>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-jacarta">
              {category}
            </p>
            <p className="font-serif italic text-[12px] text-black-coffee/55">
              {readMinutes} min
            </p>
          </div>
          <h3
            className={`mt-4 font-bold uppercase tracking-tight leading-tight text-black-coffee ${
              feature ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
            }`}
          >
            {title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm font-normal leading-relaxed text-black-coffee/75">
            {description}
          </p>
          <p className="mt-auto pt-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-jacarta">
            Baca panduan{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
