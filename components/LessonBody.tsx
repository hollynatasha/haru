"use client";

import type { LessonSection } from "@/lib/lessons";
import { LESSON_FIGURES } from "./LessonFigures";

/**
 * Lesson prose. Deliberately plainer than the guide renderer: no icons beside
 * headings, grey body on near-black headings, and an interactive figure where
 * a section has one — the figure does the explaining the prose would repeat.
 */
export function LessonBody({ body }: { body: LessonSection[] }) {
  return (
    <div className="space-y-10">
      {body.map((section, i) => {
        const Figure = section.figure
          ? LESSON_FIGURES[section.figure]
          : undefined;
        return (
          <section key={i}>
            {section.heading && (
              <h2 className="text-[1.05rem] font-semibold tracking-[-0.02em] text-black-coffee sm:text-lg">
                {section.heading}
              </h2>
            )}
            <div className={section.heading ? "mt-4 space-y-5" : "space-y-5"}>
              {section.paragraphs.map((p, j) => (
                <p
                  key={j}
                  className="text-[1.0625rem] leading-[1.8] text-black-coffee/75"
                >
                  {p}
                </p>
              ))}
            </div>
            {Figure && <Figure />}
          </section>
        );
      })}
    </div>
  );
}
