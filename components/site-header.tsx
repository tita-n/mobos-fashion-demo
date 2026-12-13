import Link from 'next/link';
import { BRAND, CATEGORIES, ORDER_MESSAGE, waLink } from '@/lib/site';

const NAV = CATEGORIES;

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm">
      <div className="bg-burgundy text-cream">
        <p className="mx-auto max-w-page px-5 py-1.5 text-center text-[9px] tracking-wide2 uppercase sm:px-8 sm:py-2 sm:text-[11px]">
          Free Lagos delivery over ₦300,000
          <span className="mx-2 hidden opacity-40 sm:inline">·</span>
          <span className="hidden sm:inline">Same-day Lagos delivery</span>
        </p>
      </div>

      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/mobos-fashion"
          className="group flex flex-col leading-none"
          aria-label="Mobos Fashion home"
        >
          <span className="font-display text-[26px] tracking-tight text-burgundy sm:text-[30px]">
            Mobos
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-wide3 text-muted sm:text-[10px]">
            Fashion · Lagos
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[11px] uppercase tracking-wide2 text-ink">
            {NAV.map((item) => (
              <li key={item.name}>
                <a
                  className="transition-colors duration-150 hover:text-burgundy"
                  href={`#${item.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={waLink(ORDER_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 bg-burgundy px-5 py-3 text-[10px] uppercase tracking-wide2 text-cream transition-colors duration-150 hover:bg-burgundy-deep sm:inline-flex"
        >
          Order on WhatsApp
        </a>

        <a
          href={BRAND.phoneHref}
          className="border border-burgundy px-4 py-3 text-[10px] uppercase tracking-wide2 text-burgundy sm:hidden"
        >
          Call us
        </a>
      </div>

      <div className="border-t border-line/70 lg:hidden">
        <ul className="no-scrollbar mx-auto flex max-w-page items-center gap-6 overflow-x-auto px-5 py-2.5 text-[10px] uppercase tracking-wide2 text-muted sm:px-8">
          {NAV.map((item) => (
            <li key={item.name} className="shrink-0">
              <a
                className="whitespace-nowrap transition-colors duration-150 hover:text-burgundy"
                href={`#${item.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
