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
    <div className="mx-auto max-w-4xl">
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
            <p className="border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-black-coffee/40">
              {g.name}
            </p>
            {/* Two columns from sm up: full-width rows put the read time a
                long way from the title on a wide screen. */}
            <div className="grid sm:grid-cols-2 sm:gap-x-8">
              {g.items.map((l) => (
                <Link
                  key={l.slug}
                  href={`/ai-resources/mulai/${l.slug}`}
                  className="group flex items-start gap-3.5 border-b border-line py-4 transition-colors hover:bg-[#fbfaf8] sm:px-2"
                >
                  <LessonIcon name={l.icon} tone={l.tone} size={28} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold leading-snug text-black-coffee transition-colors group-hover:text-jacarta">
                      {l.title}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-black-coffee/55">
                      {l.blurb}
                    </span>
                    <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-black-coffee/35">
                      {l.readMinutes} menit
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-black-coffee/25 transition-all group-hover:translate-x-1 group-hover:text-jacarta"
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
