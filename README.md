# Mobos Fashion — demo site

A sales demo of a modern shop and brand site for **Mobos Fashion**, a women's fashion
retailer in Lagos, trading since 2001.

- `/` — demo index. More demos can be added to the `DEMOS` list in `app/page.tsx`.
- `/mobos-fashion` — the Mobos Fashion demo.

## Stack

Next.js (App Router, static pages), TypeScript, Tailwind CSS. One serif display face
(Playfair Display, via `@fontsource-variable`) and system sans. No UI libraries and no
animation libraries.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000/mobos-fashion

## Edit content

Most copy, contact details, categories and boutique addresses live in `lib/site.ts`.
Products and images are in `lib/images.ts`. Page sections are in
`app/mobos-fashion/page.tsx`.

WhatsApp order links use `waLink(message)` from `lib/site.ts` and open
`wa.me/2348099966267` with a prefilled message.

## Notes

- Photography is generated placeholder imagery, not Mobos products.
- No prices are shown. Every product says "Price on request".
- Demo concept by [Vertex Studio](https://vertex-liard-three.vercel.app) · 0916 045 2071.
