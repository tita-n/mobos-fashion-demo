import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F2E7',
        'cream-deep': '#EFE4D3',
        burgundy: '#571A22',
        'burgundy-deep': '#3D1017',
        ink: '#241917',
        muted: '#6E6058',
        line: '#DCCFBB',
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', 'Georgia', 'Times New Roman', 'serif'],
      },
      letterSpacing: {
        wide2: '0.18em',
        wide3: '0.28em',
      },
      maxWidth: {
        page: '80rem',
      },
    },
  },
  plugins: [],
};

export default config;
