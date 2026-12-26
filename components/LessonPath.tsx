import Link from "next/link";
import { LESSONS, LESSON_GROUPS } from "@/lib/lessons";
import { LessonIcon } from "./LessonIcon";

/**
 * The chapter index: grouped rows, not cards. A track is a sequence, and six
 * cards side by side would read as six unrelated choices.
 */
export function LessonPath() {
  const groups = LESSON_GROUPS.map((name) => ({
    name,
    items: LESSONS.filter((l) => l.group === name),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
          belum pernah pakai ai
        </p>
        <h2 className="mt-3 font-serif italic text-3xl sm:text-4xl text-black-coffee">
          Mulai dari sini<span className="text-jacarta">.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-black-coffee/60">
          Baca Dasar dulu, urut. Sisanya tinggal pilih yang kepake buat kamu.
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {groups.map((g) => (
          <div key={g.name}>
            <p className="pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-black-coffee/40">
              {g.name}
            </p>
            <div className="border-t border-line">
              {g.items.map((l) => (
                <Link
                  key={l.slug}
                  href={`/ai-resources/mulai/${l.slug}`}
                  className="group flex items-center gap-4 border-b border-line py-4 transition-colors hover:bg-[#fbfaf8] sm:gap-5 sm:px-2"
                >
                  <LessonIcon name={l.icon} tone={l.tone} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold text-black-coffee transition-colors group-hover:text-jacarta sm:text-base">
                      {l.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-relaxed text-black-coffee/55">
                      {l.blurb}
                    </span>
                  </span>
                  <span className="hidden shrink-0 font-mono text-[11px] text-black-coffee/35 sm:block">
                    {l.readMinutes} menit
                  </span>
                  <span
                    aria-hidden
                    className="shrink-0 text-black-coffee/25 transition-all group-hover:translate-x-1 group-hover:text-jacarta"
                  >
                    ›
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
