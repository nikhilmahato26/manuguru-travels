# Car Rentals Manuguru — Website

Premium, mobile-first car rental website built with **React + Vite + Tailwind CSS**.

## Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion (animations)
- React Router DOM (routing)
- Swiper (testimonials slider)
- React Hook Form (booking form)
- React Icons + Lucide React (icons via a curated registry)

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Architecture

- `src/data/siteContent.js` — **single source of truth**. All copy, contact
  details, fleet, services, gallery and testimonials live here. Edit this file
  to change content; nothing is hardcoded in components.
- `src/utils/icons.js` — **curated icon registry**. Icons are imported by name
  (never `import *`) so Vite tree-shakes the bundle.
- `src/utils/links.js` — tel / mail / WhatsApp link builders. The booking form
  submits by opening WhatsApp with a pre-filled message — no backend required.
- `src/components/{ui,layout,sections}` — UI primitives, layout chrome and page
  sections.
- `src/hooks` — `useCountUp` (stat counters), `useScrolled` (navbar state).

## Pre-launch checklist

1. **Images** — replace the Unsplash URLs in `src/data/siteContent.js`
   (`images`, `services[].image`, `gallery[].image`, `fleet.featured.image`)
   with the real Swift VXI and service photos. Drop files into
   `src/assets/images/` and import them, or keep them as hosted URLs.
2. **Verify contact details** — phone `+91 96402 40494` and email are set in
   `business` at the top of `siteContent.js`.
3. **Canonical URL / OG** — update the domain in `index.html` once live.
4. **Favicon** — swap `public/favicon.svg` for the brand logo if you have one.

## Deploy

Any static host works (Netlify, Vercel, GCP bucket, Hostinger). Build with
`npm run build` and serve the `/dist` folder.
