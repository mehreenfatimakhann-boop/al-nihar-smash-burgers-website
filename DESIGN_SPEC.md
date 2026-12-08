# Design Spec Blueprint — Al Nihar (Inspired by Thunderbuns)

This blueprint documents the structural, typographic, chromatic, photographic, motion, and responsive architecture extracted from `thunder-buns.com` and adapted to **Al Nihar** (Okhla Head, New Delhi — Smash Burgers & London-Inspired Chocolate Strawberries, serving a young, funky Delhi crowd across two signature kitchen sections).

---

## 1. Layout & Grid Architecture

- **Fluid Scaling System (`--size-font`)**:
  - Uses a proportional `em` unit system anchored to `--size-unit: 10`:
    - Mobile `<480px`: `--size-container-ideal: 390`, `clamp(320px, 100vw, 479px)`, `4` columns, `--grid-gap: 2em`
    - Mobile Landscape `480px–767px`: `--size-container-ideal: 550`, `clamp(480px, 100vw, 767px)`
    - Tablet `768px–991px`: `--size-container-ideal: 834`, `clamp(768px, 100vw, 991px)`, `6` columns
    - Desktop `992px–1919px`: `--size-container-ideal: 1440`, `clamp(992px, 100vw, 1920px)`, `7` columns, `--grid-gap: 3em`, `.container` horizontal padding `12em` (`2em` on mobile/tablet)
    - Wide `>=1920px`: `clamp(1920px, 100vw, 3840px)`
- **Header & Sticky Navigation Behavior**:
  - Fixed top bar (`position: fixed; top: 0; left: 0; z-index: 1030; pointer-events: none` on wrapper, `pointer-events: all` on interactive islands).
  - Top full-width scrolling announcement marquee bar (`height: 3.33em`, `#1e351f` background, `#cfea3d` italic uppercase text: `"SMASH BURGERS & LONDON CHOCOLATE STRAWBERRIES · OKHLA HEAD DELHI —"`), which slides in from `translateY(-100%)` on load.
  - Below marquee: `.nav-inner` with left pill brand wordmark (`Al Nihar` on `#faf7ec` pill, `border-radius: 100px`) and right `.nav-right` cluster containing a quick-mode/section pill + `.nav-cta` lime pill (`#cfea3d`) housing a white `"Order"` button (`border-radius: 100px`) and `"Menu"` hamburger toggle button.
  - **Scroll-direction reveal**: `[data-scrolling-started="true"][data-scrolling-direction="down"]` smoothly slides `.logo-link` off left and `.nav-right` off right (`transform: translate(...)`), returning immediately on scroll up.
  - Full-width rounded drop-down `.nav-menu` (`background: #cfea3d`, `border-radius: 0 0 11.26em 11.26em` on desktop) with giant uppercase display links (`5.2em` desktop, `3.2em` mobile) with pink (`#f3c6dd`) swipe-highlight bars on hover/active, plus social links and blurred backdrop.
- **Homepage Section Order**:
  1. **Hero (`.hero`)**: `min-height: var(--hero-height, 100svh)` full-bleed dark `#2B1D14` canvas with parallax background photography + warm cocoa gradient scrim, centered larger display `<h1>` (`"Smashed in Okhla. Drenched in London."`) animating with a `0.8s` fade-up on page load, 4 angled SVG shards around the headline, and an angled rotated primary CTA button (`"Order now"`).
  2. **Intro + Two-Section Spotlight + Interactive Okhla Map (`.intro`)**: 7-column desktop grid (`text` on cols `1/4`, interactive Okhla Head / Tikona Park locator map on cols `5/8`, `height: 53.2em`). Highlights **Section 01: Smash Burgers** and **Section 02: London Strawberry Chocolate**.
  3. **Neighborhood / Two-Section Claim (`.award`)**: Full-width centered condensed display statement (`"Smash Burgers & London Strawberries"`) with dual-section floating badge (`01 · Hot Smash × 02 · Berry Cup`).
  4. **Four Tilted Vibe Cards (`.personen`)**: 4 staggered/tilted `4:5` cards overlapping horizontally on desktop, rotated with custom SVG doodles and focus-hover spotlighting.
  5. **Menu Showcase & Overlapping Horizontal Slider (`.menu.light-green-bg`)**: Warm cream `#FAF7EC` showcase band with section filter tabs (`All Drops`, `01 · Smash Burgers`, `02 · Strawberry Choc`), `"Full menu"` CTA, and draggable/scrollable `.overlapping-slider__wrap` (automatically switches to a clean 1-column vertical stack under `640px`).
  6. **@al_nihar_ Instagram Gallery Section (`.social-section`)**: Dark `#2B1D14` gallery with crisp unbranded `ig-*.jpg` cafe photography locked to a strict `4:5` (`aspect-ratio: 4 / 5`) ratio across 5 staggered columns with cursor momentum-hover inertia physics.
  7. **Dual CTA Section (`.cta-section.white-bg`)**: Warm cream `#FAF7EC` band with `"Pull up to Okhla Head"` and `"Host a smash & berry night"` angled `#E8A24A` CTAs.
  8. **Opening Hours Section (`.opening-hours`)**: Positioned directly above `<footer>`, listing Monday–Sunday (`1:00 PM – 11:00 PM`) with today's day dynamically highlighted via JavaScript (`is-today`).
- **Footer (`<footer>`)**:
  - Deep cocoa `#21150E`, 3-zone horizontal row (`social-links` in `#E8A24A`, centered `"All rights reserved to Al Nihar™"` + links, and right `"Visit Info"` hover tile + custom lightning mark).
- **Subpages (`/pages/*.html`)**:
  - `pages/menu.html`, `pages/our-story.html`, `pages/order.html`, `pages/faq-reviews.html` — all share `#2B1D14` / `#E8A24A`, `0.8s` hero fade-up, `4:5` photography, hidden top marquee below `640px`, and the Opening Hours block above `<footer>`.

---

## 2. Typography

- **Font Families**:
  - **Display Primary (`h1`–`h6`)**: `'Bungee', 'Bowlby One', sans-serif` — blocky uppercase display (`line-height: 0.92`).
  - **Display Condensed Secondary (`h3` subtitles, `.cta-section h2`, card titles)**: `'Anton', sans-serif`.
  - **Body & UI Controls (`p`, `.btn`, `nav`, `footer`)**: `'Plus Jakarta Sans', sans-serif`.
- **Size Hierarchy (in `em` against `--size-font`)**:
  - Hero `h1`: `4.5em` (mobile) → `6.4em` (480px) → `10.2em` (768px) → `min(14.2em, 140px)` (desktop home)
  - Section `h2`: `3.1em`–`5em` (mobile) → `4.6em`–`11em` (desktop)
  - Subheadings `h3`: `2.2em`–`3.8em`
  - Body `.paragraph p`: `1.45em`–`1.7em`, `line-height: 1.4`
  - Primary `.btn.primary`: `2em`–`2.8em` uppercase `800` weight

---

## 3. Color Palette

- **Primary Canvas Background**: `#2B1D14` (`--bg-primary`, Espresso Cocoa)
- **Deep Surface (Header Marquee, Map Card, Hours Card, Footer)**: `#21150E` (`--bg-deep`)
- **Primary Buttons, Links & Interactive Accents**: `#E8A24A` (`--accent`, Warm Amber) with `#F2B668` hover (`--accent-hover`)
- **Warm Cream Contrast Surface**: `#FAF7EC` (`--white`) & `#FFFFFF` (`--pure-white`)
- **Secondary Berry Highlights**: `#F3C6DD` (`--berry-rose`) & `#C83E4D` (`--berry-red`)

---

## 4. Imagery Style

- **Photo Treatment**: Clean, unbranded cafe & food photography (`ig-smash.jpg`, `ig-strawberry.jpg`, `ig-tableflatlay.jpg`, `ig-grill.jpg`, `ig-hangout.jpg`, `hero-smash.jpg`, `burger-classic.jpg`, `loaded-fries.jpg`) with `object-fit: cover` and zero rival logos or watermarked text.
- **Aspect Ratios & Borders**:
  - Hero background: Full viewport (`16:9` landscape crop).
  - Tilted vibe cards (`.personen`), Instagram gallery cards (`.image-wrapper__media`), Menu slider visuals (`.menu-card__visual`), Menu grid visuals (`.menu-item-card__img`), and Story collage/split visuals (`.collage-five-item`, `.what-we-do__img`): strict `4:5` (`aspect-ratio: 4 / 5`).

---

## 5. Animations & Interactions

- **Page-Load Sequence**: Quick `#loader` dismissal -> `nav-in` header slide -> `.hero.is-ready h1` runs `@keyframes heroFadeUp` (`0.8s cubic-bezier(0.16, 1, 0.3, 1)`), followed by CTA & corner shard entrances.
- **Overlapping Menu Slider & Filter**: Pointer drag + prev/next controls on `>= 640px`; clean 1-column stack under `640px`.
- **Dynamic Opening Hours**: `initOpeningHours()` checks `new Date().getDay()` and applies `.is-today` to today's `[data-day]` row.
- **Scroll Parallax, Focus Hover, Momentum Hover, Click Shards, Accordion**: All preserved with `prefers-reduced-motion` fallbacks.

---

## 6. Responsive Behavior

- **Mobile (`< 640px`)**: Top marquee (`.marquee-advanced`) hidden cleanly (`display: none`), menu showcase cards stack in 1 column (`grid-template-columns: 1fr`), hero shards hidden to keep headline crisp, 4:5 gallery stacks cleanly.
- **Tablet (`768px–991px`)**: `6`-column grid, visible marquee + Order pill, 3-column Instagram gallery, horizontal overlapping slider.
- **Desktop (`>= 992px`)**: `7`-column grid, 5-column staggered Instagram gallery, side-by-side Opening Hours grid above footer.

