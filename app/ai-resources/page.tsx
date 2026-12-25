import { GUIDES } from "@/lib/content";
import { ResourcesBrowser } from "@/components/ResourcesBrowser";
import { BackToHome } from "@/components/BackToHome";

export const metadata = {
  title: "Resources, Holly Natasha",
  description:
    "Free guides, prompts, and workflows for building with AI. By Holly Natasha.",
};

export default function AiResourcesPage() {
  const guides = GUIDES.map((g) => ({
    slug: g.slug,
    category: g.category,
    title: g.title,
    description: g.description,
    readMinutes: g.readMinutes,
    publishedAt: g.publishedAt,
  }));

  return (
    <>
      <section className="relative bg-cream bg-wash px-6 pt-10 pb-16 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <BackToHome variant="light" />

          <div className="mt-20 sm:mt-28 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
              resources
            </p>
            <h1 className="mt-6 font-display uppercase tracking-[-0.04em] text-black-coffee leading-[0.88] text-[4.5rem] sm:text-[8rem] lg:text-[10rem]">
              RESOURCES
            </h1>
            <p className="mt-8 max-w-xl mx-auto font-serif italic text-base sm:text-lg text-black-coffee/70">
              {guides.length} panduan, prompt, dan workflow dari video-videoku.
              Gratis semua.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 pb-20">
        <ResourcesBrowser guides={guides} />
      </section>
    </>
  );
}
