export const BRAND = {
  name: 'Mobos Fashion',
  tagline: 'Born in Africa. Built for the World.',
  lines: [
    'Empowering women through style for over 2 decades.',
    'Timeless confidence.',
  ],
  phone: '+234 809 996 6267',
  phoneHref: 'tel:+2348099966267',
  whatsappNumber: '2348099966267',
  email: 'info@mobosfashion.com',
  instagram: 'https://instagram.com/mobosfashion',
  instagramHandle: '@mobosfashion',
  since: 2001,
  liveStore: 'https://mobosfashion.com',
  studio: {
    name: 'Vertex Studio',
    url: 'https://vertex-liard-three.vercel.app',
    phone: '0916 045 2071',
  },
};

export function waLink(message?: string) {
  const base = `https://wa.me/${BRAND.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const ORDER_MESSAGE =
  'Hello Mobos Fashion, I saw your website and I would like to place an order.';

export type Category = {
  name: string;
  note: string;
};

export const CATEGORIES: Category[] = [
  { name: 'New In', note: 'This week at Mobos' },
  { name: 'Clothing', note: 'Boubou, kaftan, pleats' },
  { name: 'Shoes', note: 'Elevate heels and more' },
  { name: 'Handbags', note: 'Leather and resin' },
  { name: 'Accessories', note: 'Finishing pieces' },
  { name: 'Pretty Pleat', note: 'The pleat edit' },
  { name: 'Sale', note: 'End of season' },
];

export type Boutique = {
  city: string;
  area: string;
  address: string;
};

export const BOUTIQUES: Boutique[] = [
  { city: 'Lagos', area: 'Ikoyi', address: '148 Awolowo Road, Ikoyi' },
  { city: 'Lagos', area: 'Lekki', address: 'Shop 68, The Palms Mall, Lekki' },
  { city: 'Lagos', area: 'Surulere', address: '16 Adelabu Street, Surulere' },
];

export function mapsLink(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Mobos Fashion, ${address}, Lagos, Nigeria`,
  )}`;
}
