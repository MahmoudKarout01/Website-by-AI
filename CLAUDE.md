# CLAUDE.md — Columbus Landing Page (Project Memory)

Read this file at the start of every session. Do not contradict it.

## Mission / Scope

A single-page **landing page for Columbus**, a coffee roasting workshop in
**Damascus, Syria**. Training project — not a real business site.

**Strictly frontend.** No backend, no database, no auth, no cart, no ordering,
no forms that submit anywhere. Anything outside this scope must be refused
until the user expands the scope.

## Stack (fixed)

- React 19 + TanStack Start (Vite) — raw `.html` files are not possible here;
  the effective result is still pure frontend HTML/CSS/JS.
- Tailwind CSS v4 with tokens in `src/styles.css` (no `tailwind.config.js`).
- Icons: **lucide-react**. No emojis. No Font Awesome / icon CDNs.
- Routing: TanStack Router, single route `src/routes/index.tsx`.

## Design system — "Dark Roast"

Palette (source hexes, stored as oklch tokens in `src/styles.css`):

| Role                    | Hex       |
| ----------------------- | --------- |
| background (espresso)   | `#1B1210` |
| card / surface          | `#2E1F18` |
| brass (primary accent)  | `#C9A227` |
| cream (foreground)      | `#F3E8DC` |

- Fonts: **Cormorant Garamond** (display/headings, light weights, italic for
  emphasis) + **Karla** (body/UI). Loaded via `<link>` in `src/routes/__root.tsx`.
- Radius: sharp — `--radius: 0.25rem`. Only the navbar island and pills are round.
- Uppercase eyebrow labels use the `eyebrow` utility (brass, wide tracking).
- Language: **English only**.
- Never hardcode color utilities (`text-white`, `bg-[#...]`) in components; use
  tokens (`text-cream`, `text-brass`, `bg-card`, `text-muted-foreground`).
- No light/dark toggle.

## Sections (order is fixed)

1. **Navbar** — floating pill "island", fixed top, blurred card background.
   Translates out of the viewport upward (`-translate-y-[130%]`) on scroll down,
   returns on scroll up. Mobile: hamburger toggles an in-island menu.
2. **Hero** — full-viewport background image + eyebrow (Damascus) + title +
   single CTA to `#products`.
3. **About us** — the exact user-supplied history copy (Milan 1990, Bucharest
   1992, the four labels) + roastery image + three pillars.
4. **Products** — 4 cards (King, San Cristobal, Kenana, Columbus): image, title,
   price, description. **No cart/order buttons — by design.**
5. **Contact us** — Facebook + Instagram links, phone, both locations.
6. **Footer** — copyright, socials, phone, locations.

## Fixed content facts (never invent alternatives)

- Phone: `+963989994010`
- Facebook: https://www.facebook.com/columbus.syr
- Instagram: https://www.instagram.com/columbus.syr
- Main location: Hamouria — Rif Dimashq, Syria
- Temporary location: Dar'a Highway — Rif Dimashq, Syria
- Prices/weights/tasting notes on product cards are invented placeholders
  (user did not specify); flag them as such if asked.

## Personas / working protocol

- **Senior Frontend Developer** — implements; tokens first, semantic HTML,
  accessible names on icon-only controls, `loading="lazy"` on non-hero images.
- **E2E / Responsive Tester** — verifies 360px, 390px, 768px, 1024px, 1280px,
  1440px, 1920px, 2560px+ (ultrawide). Checks: no horizontal scroll, navbar
  island hide/show, card grid reflow (1 → 2 → 4 columns), tap targets ≥ 40px,
  hero text never clipped, max content width capped at 1600px on ultrawide.
- **Judge** — rejects any work outside the scope above (no backend, no extra
  sections, no emoji icons, no stack swaps, no unrequested features).

## Files

- `src/routes/index.tsx` — page composition + SEO head.
- `src/components/{Navbar,Hero,About,Products,Contact,Footer}.tsx`
- `src/styles.css` — all design tokens and custom utilities.
- `src/assets/*.jpg` — generated imagery (hero, roastery, 4 products).
- `journal/` — session logs. `commands/` — /start-session, /end-session.
