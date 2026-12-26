import type { Section } from "@/lib/guide-content";
import { GuideIconSvg } from "./GuideIcon";
import { PromptBlock } from "./PromptBlock";

/**
 * Renders guide/lesson bodies. Extracted from the guide page so lessons and
 * guides stay typographically identical instead of drifting apart.
 */
export function GuideSections({ body }: { body: Section[] }) {
  return (
    <div className="space-y-12">
      {body.map((section, i) => (
        <div key={i}>
          {section.heading && (
            <div className="flex items-center gap-3">
              {section.icon && (
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-cream text-jacarta">
                  <GuideIconSvg name={section.icon} size={18} />
                </span>
              )}
              <h2 className="font-serif italic text-2xl sm:text-3xl text-black-coffee">
                {section.heading}
              </h2>
            </div>
          )}
          <div className="mt-5 space-y-5">
            {section.paragraphs.map((p, j) => (
              <p
                key={j}
                className="text-base sm:text-lg font-normal leading-[1.8] text-black-coffee/85"
              >
                {p}
              </p>
            ))}
          </div>
          {section.code && section.code.length > 0 && (
            <div className="mt-6 space-y-4">
              {section.code.map((c, k) => (
                <pre
                  key={k}
                  className="overflow-x-auto rounded-lg border border-line bg-jacarta/[0.04] p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed text-black-coffee whitespace-pre-wrap"
                >
                  {c}
                </pre>
              ))}
            </div>
          )}
          {section.images && section.images.length > 0 && (
            <div className="mt-8 space-y-6">
              {section.images.map((img, k) => (
                <figure key={k} className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-auto rounded-lg border border-line bg-cream"
                  />
                  {img.caption && (
                    <figcaption className="mt-3 font-serif italic text-sm text-black-coffee/60 text-center">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
          {section.prompts && section.prompts.length > 0 && (
            <div className="mt-8 space-y-8">
              {section.prompts.map((prompt, k) => (
                <PromptBlock key={k} prompt={prompt} />
              ))}
            </div>
          )}
          {section.cta && (
            <div className="mt-8 rounded-xl border border-jacarta/30 bg-jacarta/[0.04] p-6 sm:p-8">
              {section.cta.note && (
                <p className="font-serif italic text-base text-black-coffee/75">
                  {section.cta.note}
                </p>
              )}
              <a
                href={section.cta.href}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-jacarta px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-cream hover:bg-black-coffee transition-colors"
              >
                {section.cta.label}
                <span aria-hidden>→</span>
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
