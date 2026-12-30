import Link from "next/link";
import { BRAND_KIT, SPEAKING, WHATSAPP } from "@/lib/content";
import { BackToHome } from "@/components/BackToHome";
import { WhatsAppIcon } from "@/components/Icons";
import { BrandMarquee } from "@/components/BrandMarquee";
import { VideoPortfolio } from "@/components/VideoPortfolio";
import { SectionToggle } from "@/components/SectionToggle";
import { CountUpStat } from "@/components/CountUpStat";

export const metadata = {
  title: "Work with me, Holly Natasha",
  description:
    "Brand collaborations with Holly Natasha. Short-form video that gets shared and saved, made from Beijing.",
};

function Bar({
  label,
  pct,
  emphasis,
}: {
  label: string;
  pct: number;
  emphasis?: boolean;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p
          className={`text-sm sm:text-base ${
            emphasis ? "font-bold text-black-coffee" : "text-black-coffee/85"
          }`}
        >
          {label}
        </p>
        <p className="font-mono text-sm text-black-coffee/85">{pct}%</p>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-line/80 overflow-hidden">
        <div
          className="h-full rounded-full bg-jacarta"
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
    </div>
  );
}

export default function WorkWithMePage() {
  const { demographics } = BRAND_KIT;

  return (
    <>
      <section className="relative bg-white px-6 pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-5xl">
          <BackToHome variant="light" />

          <div className="mt-20 sm:mt-24 flex flex-col items-center text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
              {BRAND_KIT.hero.label}
            </p>
            <h1 className="mt-6 font-times text-6xl sm:text-8xl lg:text-[9rem] text-black-coffee leading-[0.95]">
              {BRAND_KIT.hero.title}
            </h1>
            <p className="mt-10 max-w-2xl text-base sm:text-lg font-normal leading-[1.8] text-black-coffee/85">
              {BRAND_KIT.hero.intro}
            </p>

            <dl className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {BRAND_KIT.hero.proof.map((p) => (
                <div key={p.label} className="bg-white px-3 py-5 text-center">
                  <dt className="font-display text-2xl text-jacarta sm:text-3xl">
                    {p.value}
                  </dt>
                  <dd className="mt-1.5 text-[11px] leading-snug text-black-coffee/60">
                    {p.label}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-black-coffee/35">
              {BRAND_KIT.statsWindow} &middot; {BRAND_KIT.statsDate}
            </p>

            <a
              href={WHATSAPP.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-jacarta px-7 py-4 text-cream text-sm font-semibold uppercase tracking-[0.2em] hover:bg-black-coffee transition-colors"
            >
              <WhatsAppIcon size={18} />
              Message on WhatsApp
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-black-coffee/55">
              I reply in English or Bahasa Indonesia. Tell me your product,
              market and timing, and I&apos;ll come back with formats and my
              next open filming window.
            </p>
          </div>

          <div className="mt-16 sm:mt-20">
            <SectionToggle
              items={[
                { label: "Audience", href: "#audience" },
                { label: "The numbers", href: "#numbers" },
                { label: "Work", href: "#portfolio" },
                { label: "What you can book", href: "#book" },
                { label: "Speaking", href: "#speaker" },
              ]}
            />
          </div>
        </div>
      </section>

      <section
        id="endorsements"
        className="scroll-mt-12 bg-white px-6 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <BrandMarquee brands={[...BRAND_KIT.workedWith]} />

          <div className="mt-16 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
              endorsements
            </p>
            <h2 className="mt-4 font-times text-3xl sm:text-4xl text-black-coffee">
              Brand collabs, by the numbers.
            </h2>
          </div>
        </div>
      </section>

      <section
        id="numbers"
        className="scroll-mt-12 bg-white border-t border-line px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
              the stats
            </p>
            <p className="font-mono text-xs sm:text-sm text-black-coffee/70">
              data per {BRAND_KIT.statsDate}
            </p>
          </div>

          <h2 className="mt-6 font-display uppercase tracking-[-0.04em] leading-[0.9] text-black-coffee text-5xl sm:text-7xl lg:text-[6.5rem]">
            {BRAND_KIT.funnel.banner.replace(/\.$/, "")}
            <span className="text-jacarta">.</span>
          </h2>

          <p className="mt-6 font-times text-2xl sm:text-3xl text-black-coffee">
            {BRAND_KIT.funnel.headline}
          </p>

          <p className="mt-6 max-w-2xl text-base sm:text-lg font-normal leading-[1.7] text-black-coffee/85">
            {BRAND_KIT.funnel.body}
          </p>

          <div className="mt-12 rounded-2xl bg-white border border-line overflow-hidden">
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
              {BRAND_KIT.funnelStats.map((s) => (
                <div key={s.label} className="p-8">
                  <CountUpStat
                    value={s.value}
                    className="font-black tracking-[-0.03em] text-black-coffee text-4xl sm:text-5xl block"
                  />
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-jacarta">
                    {s.label}
                  </p>
                  <p className="mt-3 font-times text-sm text-black-coffee/65">
                    {s.note}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-line grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line bg-[#fbfaf8]">
              {BRAND_KIT.topStats.map((s) => (
                <div
                  key={s.label}
                  className="px-8 py-5 flex items-baseline justify-between gap-4"
                >
                  <p className="font-mono text-xs sm:text-sm text-black-coffee/70">
                    {s.label}
                  </p>
                  <CountUpStat
                    value={s.value}
                    className="font-display text-xl sm:text-2xl text-jacarta tracking-tight"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="audience"
        className="scroll-mt-12 bg-[#fbfaf8] border-t border-line px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
            audience
          </p>
          <h2 className="mt-4 font-times text-3xl sm:text-4xl text-black-coffee">
            Where the audience actually is<span className="text-jacarta">.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-[1.8] text-black-coffee/80">
            {BRAND_KIT.audienceNote}
          </p>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div className="self-start rounded-2xl bg-white border border-line p-8">
              <p className="font-mono text-sm text-black-coffee/65">gender</p>
              <div className="mt-6 flex items-end gap-6">
                <div>
                  <p className="font-display text-5xl sm:text-6xl text-jacarta leading-none">
                    {demographics.gender.women}%
                  </p>
                  <p className="mt-2 text-sm font-bold text-black-coffee">Women</p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl text-black-coffee/35 leading-none">
                    {demographics.gender.men}%
                  </p>
                  <p className="mt-2 text-sm text-black-coffee/65">Men</p>
                </div>
              </div>
              <div className="mt-6 flex h-2.5 w-full overflow-hidden rounded-full bg-line/80">
                <div
                  className="h-full bg-jacarta"
                  style={{ width: `${demographics.gender.women}%` }}
                />
                <div
                  className="h-full bg-jacarta/30"
                  style={{ width: `${demographics.gender.men}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-line p-8">
              <p className="font-mono text-sm text-black-coffee/65">age range</p>
              <div className="mt-6 space-y-4">
                {demographics.age.map((a) => (
                  <Bar
                    key={a.range}
                    label={a.range}
                    pct={a.pct}
                    emphasis={a.range === "25–34"}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-line p-8">
              <p className="font-mono text-sm text-black-coffee/65">
                top countries
              </p>
              <div className="mt-6 space-y-5">
                {demographics.countries.map((c) => (
                  <Bar
                    key={c.name}
                    label={c.name}
                    pct={c.pct}
                    emphasis={c.name === "Indonesia"}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-line p-8">
              <p className="font-mono text-sm text-black-coffee/65">top cities</p>
              <div className="mt-6 space-y-5">
                {demographics.cities.map((c) => (
                  <Bar key={c.name} label={c.name} pct={c.pct} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="portfolio"
        className="scroll-mt-12 bg-white border-t border-line px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <VideoPortfolio videos={BRAND_KIT.videoPortfolio} />
        </div>
      </section>

      <section id="book" className="scroll-mt-12 bg-white px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
            content i make
          </p>
          <h2 className="mt-4 font-times text-3xl sm:text-4xl text-black-coffee">
            Next-level content for your brand<span className="text-jacarta">.</span>
          </h2>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {BRAND_KIT.contentTypes.map((c, i) => (
              <div
                key={c.tag}
                className="border-t border-line pt-6 flex items-start gap-6"
              >
                <p className="font-times text-sm text-jacarta shrink-0 w-8">
                  0{i + 1}
                </p>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-jacarta">
                    {c.tag}
                  </p>
                  <p className="mt-3 text-base sm:text-lg font-normal leading-[1.7] text-black-coffee/85">
                    {c.blurb}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="speaker"
        className="scroll-mt-12 bg-[#fbfaf8] px-6 py-20 sm:py-28 border-t border-line"
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
            speaker
          </p>
          <h2 className="mt-4 font-times text-5xl sm:text-7xl lg:text-8xl text-black-coffee leading-[1]">
            {SPEAKING.headline}
          </h2>
          <p className="mt-8 max-w-2xl text-base sm:text-lg font-normal leading-[1.8] text-black-coffee/85">
            {SPEAKING.body}
          </p>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-jacarta">
                topics i talk about
              </p>
              <ul className="mt-5 space-y-3">
                {SPEAKING.topics.map((t, i) => (
                  <li
                    key={t}
                    className="flex items-baseline gap-5 border-t border-line pt-3"
                  >
                    <span className="font-mono text-xs text-black-coffee/55 shrink-0 w-6">
                      0{i + 1}
                    </span>
                    <span className="text-lg sm:text-xl text-black-coffee">
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-line p-8 self-start">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-jacarta">
                past stages
              </p>
              <div className="mt-8 flex flex-col gap-8 items-center">
                {SPEAKING.pastStages.map((s) => (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={s.name}
                    src={s.logoSrc}
                    alt={s.name}
                    className={`h-12 sm:h-14 w-auto object-contain ${
                      s.invert ? "[filter:invert(1)_brightness(0.4)]" : ""
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <a
            href={WHATSAPP.href}
            target="_blank"
            rel="noreferrer noopener"
            className="group mt-14 inline-flex items-center gap-3 rounded-full border border-jacarta px-7 py-4 text-jacarta text-sm font-semibold uppercase tracking-[0.2em] hover:bg-jacarta hover:text-cream transition-colors"
          >
            <WhatsAppIcon size={18} />
            Book me for your stage
            <span className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </section>

      <section className="bg-white border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
            collaborate
          </p>
          <h2 className="mt-6 font-times text-4xl sm:text-6xl lg:text-7xl text-black-coffee leading-[1.05]">
            {BRAND_KIT.cta.headline}
          </h2>
          <p className="mt-8 text-base sm:text-lg font-normal leading-[1.8] text-black-coffee/85">
            {BRAND_KIT.cta.body}
          </p>

          <a
            href={WHATSAPP.href}
            target="_blank"
            rel="noreferrer noopener"
            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-jacarta px-8 py-5 text-cream text-sm sm:text-base font-semibold uppercase tracking-[0.2em] hover:bg-black-coffee transition-colors"
          >
            <WhatsAppIcon size={20} />
            {BRAND_KIT.cta.buttonLabel}
            <span className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>

          <p className="mt-6 font-mono text-sm text-black-coffee/65">
            {WHATSAPP.raw}
          </p>

          <p className="mt-10 font-times text-sm text-black-coffee/55">
            Prefer email?{" "}
            <Link
              href="mailto:hollysinq@gmail.com"
              className="text-jacarta hover:text-black-coffee transition-colors underline-offset-4 hover:underline"
            >
              hollysinq@gmail.com
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
