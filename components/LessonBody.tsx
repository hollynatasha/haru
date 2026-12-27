"use client";

import type { LessonSection } from "@/lib/lessons";
import { LESSON_FIGURES } from "./LessonFigures";
import { PromptBlock } from "./PromptBlock";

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
            {section.steps && section.steps.length > 0 && (
              <ol className="mt-6 space-y-3 border-l border-line pl-5">
                {section.steps.map((step, k) => (
                  <li key={k} className="relative">
                    <span className="absolute -left-[26px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-jacarta font-mono text-[9px] font-semibold text-cream">
                      {k + 1}
                    </span>
                    <p className="text-[1.0625rem] leading-[1.75] text-black-coffee/75">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            )}
            {section.prompts && section.prompts.length > 0 && (
              <div className="mt-7 space-y-6">
                {section.prompts.map((prompt, k) => (
                  <PromptBlock
                    key={k}
                    prompt={{ ...prompt, copyLabel: "Salin", copiedLabel: "Tersalin" }}
                  />
                ))}
              </div>
            )}
            {Figure && <Figure />}
          </section>
        );
      })}
    </div>
  );
}
