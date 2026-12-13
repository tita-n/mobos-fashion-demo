import { BRAND, ORDER_MESSAGE, waLink } from '@/lib/site';

export function MobileOrderBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-cream/95 px-4 py-3 backdrop-blur sm:hidden">
      <div className="flex items-center gap-3">
        <a
          href={waLink(ORDER_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-burgundy px-4 py-3 text-center text-[11px] uppercase tracking-wide2 text-cream active:bg-burgundy-deep"
        >
          Order on WhatsApp
        </a>
        <a
          href={BRAND.phoneHref}
          className="border border-burgundy px-4 py-3 text-[11px] uppercase tracking-wide2 text-burgundy"
          aria-label={`Call Mobos Fashion on ${BRAND.phone}`}
        >
          Call
        </a>
      </div>
    </div>
  );
}
