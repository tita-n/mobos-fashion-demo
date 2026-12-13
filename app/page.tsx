import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { heroBoubou } from '@/lib/images';
import { BRAND } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Vertex Studio — Demo index',
  description: 'Live website demos built by Vertex Studio.',
};

const DEMOS = [
  {
    slug: 'mobos-fashion',
    name: 'Mobos Fashion',
    kind: "Women's fashion · Lagos",
    summary:
      'A modern shop and brand site for a Lagos fashion house trading since 2001. New In, boutiques, the VR label and WhatsApp ordering.',
    image: heroBoubou,
    alt: 'Preview of the Mobos Fashion demo',
    tags: ['Fashion', 'Retail', 'WhatsApp orders'],
  },
];

export default function IndexPage() {
  return (
    <main className="min-h-screen bg-cream">
      <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
        <header>
          <p className="eyebrow">Vertex Studio</p>
          <h1 className="mt-4 max-w-xl font-display text-[2.4rem] leading-[1.05] text-ink sm:text-[3.2rem]">
            Live website demos
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
            Each demo is a working site built for one business. Open a demo on your phone to see
            how it feels.
          </p>
        </header>

        <div className="mt-10 rule" />

        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {DEMOS.map((demo) => (
            <li key={demo.slug}>
              <Link
                href={`/${demo.slug}`}
                className="group block border border-line bg-cream transition-colors duration-150 hover:border-burgundy/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
                  <Image
                    src={demo.image}
                    alt={demo.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-3 top-3 bg-cream/95 px-2.5 py-1 text-[9px] uppercase tracking-wide2 text-burgundy">
                    Live demo
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[9px] uppercase tracking-wide3 text-muted">{demo.kind}</p>
                  <h2 className="mt-2 font-display text-2xl text-ink">{demo.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{demo.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-wide2 text-burgundy underline decoration-burgundy/30 underline-offset-4 group-hover:decoration-burgundy">
                    Open demo <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}

          <li className="hidden items-center justify-center border border-dashed border-line p-8 text-center sm:flex">
            <p className="text-[11px] uppercase tracking-wide2 text-muted">
              More demos will be added here
            </p>
          </li>
        </ul>

        <footer className="mt-16 border-t border-line pt-6 text-[11px] text-muted">
          <p>
            Built by{' '}
            <a
              href={BRAND.studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-burgundy/40 pb-px text-burgundy hover:border-burgundy"
            >
              Vertex Studio
            </a>{' '}
            · {BRAND.studio.phone}
          </p>
        </footer>
      </div>
    </main>
  );
}
