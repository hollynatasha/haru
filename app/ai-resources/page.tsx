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
      <section className="relative bg-white px-6 pt-10 pb-16 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <BackToHome variant="light" />

          <div className="mt-20 sm:mt-28 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
              gratis, bahasa indonesia
            </p>
            <h1 className="mt-6 font-display uppercase tracking-[-0.04em] text-black-coffee leading-[0.86] text-[3.5rem] sm:text-[6.5rem] lg:text-[8.5rem]">
              AI ERA 101
              <span className="block text-jacarta">with HOLLY</span>
            </h1>
            <p className="mt-8 max-w-xl mx-auto font-serif italic text-base sm:text-lg text-black-coffee/65">
              Sepuluh bab buat yang baru mulai, plus {guides.length} panduan dari
              video-videoku.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 pb-16">
        <ResourcesBrowser guides={guides} />
      </section>
    </>
  );
}
