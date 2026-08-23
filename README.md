# Sunshine Properties

A cinematic, NRI-first real estate experience for **East Pune** — built to feel like a story, not a brochure. Dark charcoal + warm gold luxury theme, an interactive East Pune map as the signature hero, and trust baked into the design for buyers purchasing from abroad.

## The signature moments

- **Interactive East Pune map** (the centerpiece): hover a neighbourhood to light it up and reveal live listing counts, average price and a peek property. Tap to fly into that zone's residences.
- **Cinematic scroll journey**: pinned, scroll-linked chapters that glide between Viman Nagar, Kalyani Nagar and Kharadi.
- **NRI trust layer**: live currency toggle (INR / USD / GBP / AED), a rotating globe of where our families live, a timezone-aware "call at your morning" callback, and an animated remote-buying timeline.
- **Premium micro-interactions**: custom morphing cursor, magnetic buttons, 3D tilt cards, animated number counters, glassmorphism and film grain.
- **Immersive property detail page**: parallax fullscreen gallery with swipe, a sticky sales panel (price, EMI, WhatsApp), animated neighbourhood vibe and a 360° tour placeholder.

## Tech

- Next.js (App Router) + React
- Tailwind CSS (custom luxury design system)
- Framer Motion (GPU-friendly transforms, `whileInView` via IntersectionObserver)
- `next/image`, `prefers-reduced-motion` support throughout

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Structure

```
app/
  page.tsx                     Landing page (composes all sections)
  residences/[id]/page.tsx     Immersive property detail (statically generated)
  layout.tsx, globals.css      Fonts, theme, grain, glass, reduced-motion
components/                    Hero, EastPuneMap, CinematicJourney, NRISection,
                              ResidencesSection, PropertyDetail, CustomCursor,
                              Magnetic, TiltCard, Counter, CurrencyToggle, ...
lib/                          properties.ts, zones.ts, currency.ts (mock data)
```

## Customising

- **Listings**: edit `lib/properties.ts`.
- **Map zones** (shape, price, vibe): edit `lib/zones.ts`.
- **Currencies / rates**: edit `lib/currency.ts`.
- **Theme colours / fonts**: `tailwind.config.ts` and `app/globals.css`.

Imagery is loaded from Unsplash for the sample; swap the URLs in `lib/properties.ts` and `components/Hero.tsx` for the client's own photography.

## Deployment

Set the environment variables from `.env.example` in your hosting provider's dashboard (do not commit `.env.local`).
