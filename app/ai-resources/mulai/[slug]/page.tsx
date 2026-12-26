import { notFound } from "next/navigation";
import Link from "next/link";
import { LESSONS, lessonToText } from "@/lib/lessons";
import { LessonIcon } from "@/components/LessonIcon";
import { GUIDES } from "@/lib/content";
import { LessonBody } from "@/components/LessonBody";
import { LessonCopy } from "@/components/LessonChrome";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = LESSONS.find((l) => l.slug === slug);
  if (!lesson) return { title: "Mulai, Holly Natasha" };
  return {
    title: `${lesson.title.toLowerCase()}, Holly Natasha`,
    description: lesson.blurb,
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const i = LESSONS.findIndex((l) => l.slug === slug);
  if (i === -1) notFound();

  const lesson = LESSONS[i];
  // Next within the track; the last chapter of a track hands off to the guides.
  const next = LESSONS.slice(i + 1).find((l) => l.group === lesson.group);

  return (
    <>
      <div className="bg-white">
      <div className="px-6 pt-8">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
          <Link
            href="/ai-resources"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-black-coffee/45 transition-colors hover:text-jacarta"
          >
            ← Semua bab
          </Link>
          <div className="flex items-center gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-black-coffee/35">
              {lesson.readMinutes} menit
            </span>
            <LessonCopy text={lessonToText(lesson)} />
          </div>
        </div>
      </div>

      <header className="px-6 pt-16 pb-10 text-center sm:pt-20">
        <div className="mx-auto max-w-2xl">
          <div className="flex justify-center">
            <LessonIcon name={lesson.icon} tone={lesson.tone} size={44} />
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.26em] text-jacarta">
            {lesson.group} &middot; bab {pad(lesson.n)}
          </p>
          <h1 className="mt-5 text-[1.65rem] font-semibold tracking-[-0.03em] text-black-coffee leading-[1.2] sm:text-3xl">
            {lesson.title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-[1.7] text-black-coffee/60">
            {lesson.blurb}
          </p>
          <div className="mx-auto mt-10 h-px w-full bg-line" />
        </div>
      </header>

      <article className="px-6 pb-24">
        <div className="mx-auto max-w-2xl">
          <LessonBody body={lesson.body} />

          {lesson.next && lesson.next.length > 0 && (
            <div className="mt-16 rounded-xl border border-line bg-white p-6 sm:p-8">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-jacarta">
                kalau mau lebih dalam
              </p>
              <ul className="mt-4 space-y-3">
                {lesson.next
                  .filter((n) => GUIDES.some((g) => g.slug === n.slug))
                  .map((n) => (
                    <li key={n.slug}>
                      <Link
                        href={`/ai-resources/${n.slug}`}
                        className="group inline-flex items-start gap-2 text-base text-black-coffee transition-colors hover:text-jacarta"
                      >
                        <span className="text-jacarta">→</span>
                        <span className="underline-offset-4 group-hover:underline">
                          {n.label}
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}

        </div>
      </article>
      </div>

      {/* Peek: the next chapter shows through under the page, with a pill
          naming it. Forward-only, the way a deck of cards is read. */}
      <div className="bg-[#f1f1f0] px-6 pb-14">
        <div className="relative mx-auto max-w-2xl">
          <Link
            href={next ? `/ai-resources/mulai/${next.slug}` : "/ai-resources"}
            className="group block"
          >
            <span className="absolute left-1/2 top-0 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-black-coffee px-5 py-2.5 text-[13px] font-medium text-cream transition-transform group-hover:-translate-y-[55%]">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/55">
                {next ? `Bab ${pad(next.n)}` : "Selesai"}
              </span>
              {/* The title repeats on the card below, so on a phone the pill
                  just says there is a next one. */}
              <span className="hidden sm:inline">
                {next ? next.title : "Lanjut ke panduan"}
              </span>
              <span className="sm:hidden">{next ? "Lanjut" : "Panduan"}</span>
              <span aria-hidden>→</span>
            </span>
            <div className="scale-[0.965] rounded-t-[32px] border border-b-0 border-line bg-white px-8 pt-16 pb-10 text-center transition-transform group-hover:scale-[0.985]">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-jacarta">
                {next ? `${next.group} · bab ${pad(next.n)}` : "Abis ini"}
              </p>
              <p className="mt-4 text-[1.4rem] font-semibold tracking-[-0.02em] text-black-coffee">
                {next ? next.title : "35 panduan, gratis semua"}
              </p>
              <p className="mt-3 text-sm text-black-coffee/55">
                {next ? next.blurb : "Yang tadi dibahas pelan-pelan, dibahas lengkap di sana."}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
