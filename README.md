# Tridev Heights PG — Premium Co-Living Website

A polished, production-ready **Angular 19** website for Tridev Heights, a premium PG / co-living space in Rabale, Navi Mumbai. Built with NgModules (no standalone components), lazy-loaded feature modules, SCSS design tokens, Angular Material (snackbar), and a custom "Evergreen & Brass" design system — glassmorphism, gradients, scroll reveals, animated counters and a lightbox gallery included.

## Quick start

```bash
npm install
npm start          # dev server → http://localhost:4200
npm run build      # production build → dist/tridev-heights-pg
```

Requires Node 18.19+ (tested on Node 22) and npm 9+.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero with search bar, featured rooms, amenities, stats, testimonials, gallery preview, nearby places, FAQ preview |
| `/rooms` | All rooms with type chips + budget filter (reads `?type=` and `?budget=` query params from the home search) |
| `/rooms/:slug` | Room details — gallery, features, perks, sticky booking card, related rooms |
| `/pricing` | Plans, inclusions, add-ons, "what we never charge", payment FAQs |
| `/amenities` | All amenities grouped by category |
| `/gallery` | Filterable masonry gallery with full-screen lightbox (keyboard navigable) |
| `/contact` | Contact cards, enquiry form, embedded map |
| `/book-visit` | Visit scheduler — reactive form with date/slot picker and success state |
| `/faq` | All FAQs grouped by category |
| `/privacy-policy` | Privacy policy |
| `/404` + wildcard | Animated 404 page |

## Project structure

```
src/
├── index.html                  # SEO meta, OG tags, JSON-LD, fonts
├── styles.scss                 # Global styles: buttons, sections, chips, fields, reveal system
├── styles/
│   ├── _variables.scss         # ★ Design tokens — colors, fonts, radii, shadows, breakpoints
│   └── _mixins.scss            # respond(), glass(), hover-lift(), zoom-media(), line-clamp()
└── app/
    ├── app.module.ts           # Root module
    ├── app-routing.module.ts   # Lazy routes
    ├── app.component.*         # Shell: preloader, header, route fade, footer, WhatsApp FAB
    ├── core/
    │   ├── core.module.ts      # Header, Footer, Preloader (singleton)
    │   ├── models/index.ts     # Room, Amenity, Testimonial, Faq, GalleryImage, Stat…
    │   └── services/
    │       ├── data.service.ts # ★ ALL site content lives here
    │       └── seo.service.ts  # Per-page <title> + meta description
    ├── shared/
    │   ├── shared.module.ts
    │   ├── directives/         # appReveal (scroll reveal), appCountUp (animated counters)
    │   └── components/         # SectionHeading, RoomCard, AmenityCard, TestimonialCard,
    │                           # FaqAccordion, CtaSection, ContactForm, GalleryGrid
    └── features/               # One lazy module per page
        ├── home/  rooms/  pricing/  amenities/  gallery/
        ├── contact/  book-visit/  faq/  legal/  not-found/
```

## Customization

Nearly everything you'd want to change lives in two files:

**1. Content — `src/app/core/services/data.service.ts`**
Phone, WhatsApp, email, address, map embed, rooms (names, prices, photos, features), amenities, testimonials, FAQs, gallery images, stats, nearby places. Edit the arrays; every page updates automatically.

**2. Look & feel — `src/styles/_variables.scss`**
Brand colors (`$navy`, `$gold`, `$ink` — matched to the Tridev Heights logo), gradients, fonts, radii, shadows, breakpoints. Change `$navy`/`$gold` and the whole site re-themes.

Other common tweaks:

- **Room & gallery photos** — every photo lives in `public/images/` (`rooms/` and `gallery/`). All current photos are real photos of the property. Replace any file with your own photo of the *same filename* and it updates everywhere — no code changes needed. `data.service.ts` just points to these paths (e.g. `images/rooms/double-sharing-1.jpg`). Testimonial and team-member avatars are auto-generated initials (no photo needed) — add a real photo path back in the component if you'd like to use actual photos later.
- **Hero background video** — `public/videos/hero-bg.mp4`, with `hero-poster.jpg` as the instant-load frame shown before the clip starts. Swap in your own footage (muted, loopable, ideally under 4–5 MB) — referenced directly in `home.component.html`.
- **Logo** — brand PNGs in `public/images/` (`logo-mark.png`, `logo-full.png`, `logo-full-badges.png`) and `public/favicon.png`, generated from the official Tridev Heights logo.
- **SEO** — global tags in `src/index.html` (including JSON-LD `LodgingBusiness`); per-page titles in each component via `SeoService`.
- **WhatsApp FAB** — number set in `app.component.html`.

## Tech notes

- Angular 19 with `standalone: false` on every component/directive (classic NgModule architecture as required).
- Strict TypeScript (`strictTemplates`, `noPropertyAccessFromIndexSignature`).
- SCSS partials resolved via `stylePreprocessorOptions.includePaths` — import with `@use 'variables' as *;`.
- Scroll reveals and counters are IntersectionObserver-based and respect `prefers-reduced-motion`.
- **Email on form submit (no backend needed)** — both forms are wired to [Web3Forms](https://web3forms.com) via `src/app/core/services/form-mail.service.ts`. Setup: (1) enter your email at web3forms.com, (2) copy the Access Key you receive, (3) paste it into `ACCESS_KEY` in that file. Until a key is added, forms run in demo mode (simulated success) so the site works out of the box.

## Build output

`npm run build` emits a static site in `dist/tridev-heights-pg/browser/` — deployable to any static host (Netlify, Vercel, S3, Firebase). Configure your host to rewrite all routes to `index.html` for client-side routing.
# TridevHeights
