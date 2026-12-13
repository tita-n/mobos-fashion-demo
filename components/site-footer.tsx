import { BRAND, BOUTIQUES, waLink } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream-deep">
      <div className="mx-auto max-w-page px-5 pb-32 pt-14 sm:px-8 sm:pb-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl leading-none text-burgundy">Mobos</p>
            <p className="mt-2 text-[9px] uppercase tracking-wide3 text-muted">
              Fashion · Lagos
            </p>
            <p className="mt-5 max-w-[16rem] font-display text-lg italic leading-snug text-ink">
              {BRAND.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-wide3 text-burgundy">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a className="hover:text-burgundy" href="#new-in">
                  New In
                </a>
              </li>
              <li>
                <a className="hover:text-burgundy" href="#categories">
                  Categories
                </a>
              </li>
              <li>
                <a className="hover:text-burgundy" href="#vr">
                  VR — Victoria Robert
                </a>
              </li>
              <li>
                <a className="hover:text-burgundy" href="#boutiques">
                  Boutiques
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-wide3 text-burgundy">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a className="hover:text-burgundy" href={BRAND.phoneHref}>
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a className="hover:text-burgundy" href={waLink()}>
                  WhatsApp us
                </a>
              </li>
              <li>
                <a className="hover:text-burgundy" href={`mailto:${BRAND.email}`}>
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  className="hover:text-burgundy"
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram {BRAND.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-wide3 text-burgundy">Boutiques</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {BOUTIQUES.map((b) => (
                <li key={b.address}>{b.address}</li>
              ))}
              <li>Abuja · Accra</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rule" />

        <div className="mt-6 flex flex-col gap-4 text-[11px] leading-relaxed text-muted sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p>© {new Date().getFullYear()} Mobos Fashion, Lagos. Trading since 2001.</p>
            <p className="mt-1 max-w-xl">
              Sales demo. Photography is placeholder imagery, not Mobos products. Prices are on
              request — ask us on WhatsApp.
            </p>
          </div>
          <div className="sm:text-right">
            <p>
              Demo concept by{' '}
              <a
                href={BRAND.studio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-burgundy/40 pb-px text-burgundy hover:border-burgundy"
              >
                Vertex Studio
              </a>
            </p>
            <p className="mt-1">
              <a href="tel:+2349160452071" className="hover:text-burgundy">
                {BRAND.studio.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
