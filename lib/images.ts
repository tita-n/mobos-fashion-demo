import heroBoubou from '@/assets/images/hero-boubou.webp';
import silkKaftan from '@/assets/images/silk-kaftan.webp';
import elevateHeels from '@/assets/images/elevate-heels.webp';
import accessoriesDuo from '@/assets/images/accessories-duo.webp';
import prettyPleat from '@/assets/images/pretty-pleat.webp';
import vrJewellery from '@/assets/images/vr-jewellery.webp';
import leatherHandbag from '@/assets/images/leather-handbag.webp';
import portraitGold from '@/assets/images/portrait-gold.webp';

export {
  heroBoubou,
  silkKaftan,
  elevateHeels,
  accessoriesDuo,
  prettyPleat,
  vrJewellery,
  leatherHandbag,
  portraitGold,
};

export type Product = {
  name: string;
  category: string;
  image: typeof heroBoubou;
  alt: string;
};

export const NEW_IN: Product[] = [
  {
    name: 'Organza Boubou',
    category: 'Clothing',
    image: silkKaftan,
    alt: 'Model in a cream silk kaftan against a warm terracotta wall',
  },
  {
    name: 'Elevate Heels',
    category: 'Shoes',
    image: elevateHeels,
    alt: 'Burgundy leather slingback heels on a cream stone pedestal',
  },
  {
    name: 'Resin Clutch',
    category: 'Handbags',
    image: accessoriesDuo,
    alt: 'Burgundy resin clutch beside matching heeled sandals',
  },
  {
    name: 'Pleated Midi',
    category: 'Pretty Pleat',
    image: prettyPleat,
    alt: 'Model in a soft terracotta pleated midi dress',
  },
  {
    name: 'VR Jewellery',
    category: 'VR · Accessories',
    image: vrJewellery,
    alt: 'Gold earrings and a fine gold necklace on ivory silk',
  },
  {
    name: 'Leather Tote',
    category: 'Handbags',
    image: leatherHandbag,
    alt: 'Tan leather handbag with a short handle on a cream ledge',
  },
];
