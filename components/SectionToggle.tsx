import Link from "next/link";

type Item = { label: string; href: string };

/**
 * Page nav. Takes its items rather than hardcoding two, because what a brand
 * came for is audience and price, not a logo wall and a speaking gig.
 */
export function SectionToggle({ items }: { items: Item[] }) {
  return (
    <nav
      aria-label="Section navigation"
      className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-line py-5 sm:gap-x-8"
    >
      {items.map((item, i) => (
        <span key={item.href} className="inline-flex items-center gap-6 sm:gap-8">
          {i > 0 && (
            <span aria-hidden className="text-jacarta/30 text-sm">
              |
            </span>
          )}
          <Link
            href={item.href}
            className="group inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.18em] text-black-coffee transition-colors hover:text-jacarta sm:text-sm"
          >
            <span className="text-jacarta/50 transition-colors group-hover:text-jacarta">
              ↓
            </span>
            {item.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
