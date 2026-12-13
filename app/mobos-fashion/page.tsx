import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { MobileOrderBar } from '@/components/mobile-order-bar';
import { BRAND, BOUTIQUES, CATEGORIES, ORDER_MESSAGE, mapsLink, waLink } from '@/lib/site';
import { NEW_IN, heroBoubou, portraitGold } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Mobos Fashion — Women’s fashion, Lagos',
  description:
    'A modern shop concept for Mobos Fashion, Lagos. New In, clothing, shoes, handbags and accessories. The VR house label. Three Lagos boutiques. Order on WhatsApp.',
};

const slug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '-');

export default function MobosFashionPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-burgundy focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section className="bg-cream">
          <div className="mx-auto max-w-page px-5 pb-12 pt-10 sm:px-8 sm:pt-14 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-20">
            <div>
              <p className="eyebrow">Lagos · Since {BRAND.since}</p>
              <h1 className="mt-5 font-display text-[2.65rem] leading-[1.03] tracking-[-0.01em] text-ink min-[420px]:text-[3.1rem] sm:text-[4rem] lg:text-[4.6rem]">
                Born in Africa.
                <br />
                <span className="italic text-burgundy">Built for the World.</span>
              </h1>
              <p className="mt-6 max-w-[30rem] text-[15px] leading-relaxed text-muted sm:text-base">
                Empowering women through style for over 2 decades. Mobos Fashion dresses the
                matured and discerning woman — timeless confidence, from Ikoyi to the world.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#new-in"
                  className="bg-burgundy px-7 py-4 text-center text-[11px] uppercase tracking-wide2 text-cream transition-colors duration-150 hover:bg-burgundy-deep"
                >
                  Shop New In
                </a>
                <a
                  href={waLink(ORDER_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-burgundy/40 px-7 py-4 text-center text-[11px] uppercase tracking-wide2 text-burgundy transition-colors duration-150 hover:border-burgundy hover:bg-burgundy hover:text-cream"
                >
                  Order on WhatsApp
                </a>
              </div>

              <p className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-wide2 text-muted">
                <span className="inline-block h-1 w-1 rounded-full bg-burgundy" />
                Same-day delivery in Lagos
              </p>
            </div>

            <div className="mt-10 lg:mt-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream-deep">
                <Image
                  src={heroBoubou}
                  alt="Woman in a flowing ivory organza boubou in a warm cream room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4 text-[10px] uppercase tracking-wide2 text-muted">
                <span>The Organza Boubou</span>
                <span>Price on request</span>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials strip */}
        <section aria-label="About Mobos" className="border-y border-line">
          <div className="mx-auto grid max-w-page grid-cols-2 gap-y-6 px-5 py-7 sm:px-8 lg:grid-cols-4 lg:py-8">
            {[
              ['Since 2001', 'Dressing women in Lagos'],
              ['Three Lagos boutiques', 'Ikoyi · Lekki · Surulere'],
              ['Abuja & Accra', 'West African presence'],
              ['Worldwide shipping', 'Wherever you are'],
            ].map(([title, note]) => (
              <div key={title} className="pr-2">
                <p className="font-display text-lg leading-tight text-ink">{title}</p>
                <p className="mt-1 text-[11px] leading-snug text-muted">{note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* New In */}
        <section id="new-in" className="scroll-mt-40">
          <div className="mx-auto max-w-page px-5 py-14 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">New In</p>
                <h2 className="mt-3 text-3xl text-ink sm:text-[2.75rem] sm:leading-tight">
                  This week at Mobos
                </h2>
              </div>
              <a
                href={waLink('Hello Mobos Fashion, please send me the current New In list.')}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden text-[10px] uppercase tracking-wide2 text-burgundy underline decoration-burgundy/30 underline-offset-4 hover:decoration-burgundy sm:block"
              >
                Request the full list
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-10 sm:gap-x-6 lg:grid-cols-3">
              {NEW_IN.map((product) => (
                <article key={product.name} className="group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-cream-deep">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(max-width: 1024px) 45vw, 30vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-3 text-[9px] uppercase tracking-wide3 text-muted">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-display text-base leading-snug text-ink sm:text-lg">
                    {product.name}
                  </h3>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-muted">Price on request</span>
                    <a
                      href={waLink(
                        `Hello Mobos Fashion, I would like to order the ${product.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] uppercase tracking-wide2 text-burgundy underline decoration-burgundy/30 underline-offset-4 hover:decoration-burgundy"
                    >
                      Enquire
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-8 text-[11px] leading-relaxed text-muted sm:hidden">
              Prices are on request. Tap Enquire to ask on WhatsApp.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="scroll-mt-40 border-y border-line bg-cream-deep/40">
          <div className="mx-auto max-w-page px-5 py-14 sm:px-8 sm:py-20">
            <p className="eyebrow">Shop by category</p>
            <h2 className="mt-3 max-w-xl text-3xl text-ink sm:text-[2.75rem] sm:leading-tight">
              Seven ways to dress well
            </h2>

            <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:mt-10 lg:grid-cols-4">
              {CATEGORIES.map((category) => (
                <li key={category.name} id={slug(category.name)} className="scroll-mt-40">
                  <a
                    href={waLink(
                      `Hello Mobos Fashion, I would like to see your ${category.name} pieces.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full min-h-[7.5rem] flex-col justify-between bg-cream p-4 transition-colors duration-150 hover:bg-cream-deep sm:min-h-[9rem] sm:p-6"
                  >
                    <span className="text-[9px] uppercase tracking-wide3 text-muted">
                      {category.note}
                    </span>
                    <span className="flex items-end justify-between gap-2">
                      <span className="font-display text-xl leading-tight text-ink sm:text-2xl">
                        {category.name}
                      </span>
                      <span
                        aria-hidden
                        className="pb-1 text-sm text-burgundy transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex flex-col justify-between bg-cream p-4 sm:p-6">
                <span className="text-[9px] uppercase tracking-wide3 text-muted">
                  Not sure of your size?
                </span>
                <span className="font-display text-xl italic leading-tight text-burgundy">
                  Ask us. We will help you choose.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* VR label */}
        <section id="vr" className="scroll-mt-40 bg-burgundy text-cream">
          <div className="mx-auto max-w-page px-5 py-14 sm:px-8 sm:py-20 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-burgundy-deep lg:order-2 lg:aspect-[4/5]">
              <Image
                src={portraitGold}
                alt="Portrait of a woman wearing gold earrings and a cream silk wrap"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            <div className="mt-10 lg:mt-0 lg:order-1">
              <p className="text-[10px] uppercase tracking-wide3 text-cream/60">
                The house label
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] text-cream sm:text-[3.5rem]">
                VR
                <span className="mt-2 block font-display text-lg italic tracking-normal text-cream/70 sm:text-xl">
                  Victoria Robert
                </span>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/80">
                Our own label, launched in 2015. Small releases. Pieces made to be kept.
              </p>

              <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-cream/20 pt-6">
                {[
                  ['2015', 'Launched'],
                  ['Small', 'Releases'],
                  ['Kept', 'Not replaced'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="font-display text-2xl text-cream">{value}</dt>
                    <dd className="mt-1 text-[9px] uppercase tracking-wide2 text-cream/60">
                      {label}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href={waLink(
                  'Hello Mobos Fashion, I would like to see the VR (Victoria Robert) pieces.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex bg-cream px-7 py-4 text-[11px] uppercase tracking-wide2 text-burgundy transition-colors duration-150 hover:bg-cream-deep"
              >
                See the VR collection
              </a>
            </div>
          </div>
        </section>

        {/* Sale band */}
        <section id="sale" className="scroll-mt-40 border-b border-line">
          <div className="mx-auto flex max-w-page flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="eyebrow">Sale</p>
              <p className="mt-2 max-w-lg font-display text-xl leading-snug text-ink sm:text-2xl">
                The Sale rail, end of season. Ask us what is left in your size.
              </p>
            </div>
            <a
              href={waLink('Hello Mobos Fashion, what is on the Sale rail right now?')}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start border border-burgundy px-6 py-3 text-[10px] uppercase tracking-wide2 text-burgundy transition-colors duration-150 hover:bg-burgundy hover:text-cream sm:self-auto"
            >
              Ask about Sale
            </a>
          </div>
        </section>

        {/* Boutiques */}
        <section id="boutiques" className="scroll-mt-40">
          <div className="mx-auto max-w-page px-5 py-14 sm:px-8 sm:py-20">
            <div className="max-w-2xl">
              <p className="eyebrow">Boutique finder</p>
              <h2 className="mt-3 text-3xl text-ink sm:text-[2.75rem] sm:leading-tight">
                Three boutiques in Lagos
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Come in, try pieces on, and let us help you find your fit. You will also find us in
                Abuja and Accra.
              </p>
            </div>

            <div className="mt-9 grid gap-px bg-line sm:grid-cols-3">
              {BOUTIQUES.map((boutique, index) => (
                <div key={boutique.address} className="flex flex-col bg-cream p-6 sm:p-7">
                  <span className="text-[9px] uppercase tracking-wide3 text-muted">
                    {String(index + 1).padStart(2, '0')} · {boutique.city}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink">{boutique.area}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {boutique.address}
                  </p>
                  <a
                    href={mapsLink(boutique.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-wide2 text-burgundy underline decoration-burgundy/30 underline-offset-4 hover:decoration-burgundy"
                  >
                    Open in Maps <span aria-hidden>→</span>
                  </a>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[11px] uppercase tracking-wide2 text-muted">
              Abuja · Accra · by appointment and in store
            </p>
          </div>
        </section>

        {/* Delivery */}
        <section id="delivery" className="scroll-mt-40 border-y border-line bg-cream-deep/40">
          <div className="mx-auto max-w-page px-5 py-14 sm:px-8 sm:py-20">
            <p className="eyebrow">Delivery</p>
            <h2 className="mt-3 text-3xl text-ink sm:text-[2.75rem] sm:leading-tight">
              From our door to yours
            </h2>

            <dl className="mt-9 grid gap-8 sm:grid-cols-3 sm:gap-10">
              {[
                [
                  'Same-day Lagos delivery',
                  'Order early in the day and we deliver across Lagos the same day.',
                ],
                ['Free over ₦300,000', 'Lagos delivery is free on orders above ₦300,000.'],
                ['Worldwide shipping', 'We ship to customers outside Nigeria.'],
              ].map(([title, note]) => (
                <div key={title} className="border-t border-line pt-5">
                  <dt className="font-display text-xl leading-snug text-ink">{title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">{note}</dd>
                </div>
              ))}
            </dl>

            <a
              href={waLink('Hello Mobos Fashion, please confirm delivery to my area.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex text-[10px] uppercase tracking-wide2 text-burgundy underline decoration-burgundy/30 underline-offset-4 hover:decoration-burgundy"
            >
              Confirm delivery to your area
            </a>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-burgundy-deep text-cream">
          <div className="mx-auto max-w-page px-5 py-14 sm:px-8 sm:py-16">
            <p className="text-[10px] uppercase tracking-wide3 text-cream/60">Timeless confidence</p>
            <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="max-w-lg font-display text-3xl leading-tight text-cream sm:text-[2.6rem]">
                Send us a message. We will help you choose.
              </h2>
              <div className="flex flex-col gap-3 sm:items-end">
                <a
                  href={waLink(ORDER_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cream px-7 py-4 text-center text-[11px] uppercase tracking-wide2 text-burgundy transition-colors duration-150 hover:bg-cream-deep"
                >
                  Order on WhatsApp
                </a>
                <p className="text-[11px] text-cream/70">
                  {BRAND.phone} · {BRAND.email}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileOrderBar />
    </>
  );
}
