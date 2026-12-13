import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mobos Fashion — Born in Africa. Built for the World.',
  description:
    'Mobos Fashion is a women’s fashion house in Lagos, trading since 2001. Empowering women through style for over 2 decades. Timeless confidence.',
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#F8F2E7',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
