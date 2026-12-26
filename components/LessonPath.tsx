import Link from "next/link";
import { LESSONS } from "@/lib/lessons";

/**
 * The beginner path: a numbered list, not a card grid. Six rows read as a
 * sequence; six cards would read as six unrelated choices.
 */
export function LessonPath() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
          belum pernah pakai ai
        </p>
        <h2 className="mt-3 font-serif italic text-3xl sm:text-4xl text-black-coffee">
          Mulai dari sini<span className="text-jacarta">.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-black-coffee/65">
          Enam bab pendek, dibaca urut. Abis itu panduan di bawah bakal jauh
          lebih masuk.
        </p>
      </div>

      <ol className="mt-10 border-t border-line">
        {LESSONS.map((l) => (
          <li key={l.slug} className="border-b border-line">
            <Link
              href={`/ai-resources/mulai/${l.slug}`}
              className="group flex items-baseline gap-5 py-5 transition-colors hover:bg-white/50 sm:gap-7 sm:px-3"
            >
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-jacarta/50 transition-colors group-hover:text-jacarta">
                {String(l.n).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold text-black-coffee transition-colors group-hover:text-jacarta sm:text-lg">
                  {l.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-black-coffee/60">
                  {l.blurb}
                </span>
              </span>
              <span className="hidden shrink-0 font-serif italic text-sm text-black-coffee/45 sm:block">
                {l.readMinutes} menit
              </span>
              <span
                aria-hidden
                className="shrink-0 text-jacarta/40 transition-all group-hover:translate-x-1 group-hover:text-jacarta"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
