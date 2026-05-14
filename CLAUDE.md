# La Maison Archive — Claude Guidelines

---

## Website Goal

**La Maison Archive** is a luxury 代購 (purchasing agent) website for women aged 25–40 in Taiwan.

### Brand Identity
- **Voice:** Refined, warm, trustworthy — never flashy, never discount-retail
- **Aesthetic:** Editorial luxury — think Vogue Asia, not Shopee. High whitespace, typography-forward, curated product storytelling
- **Language:** Traditional Chinese UI with English brand names
- **Inspiration:** aaronkr.co design language — minimal, editorial, dark + metallic. Elevated further with Chanel/Hermès palette

### What We Sell
| Category | Brands / Examples |
|---|---|
| Luxury Bags | Dior Saddle, Celine Triomphe/Ava/Cabas, Miu Miu Wander/Cleo |
| Japan Edit | Issey Miyake Bao Bao, SNIDEL, Cosme Decorté, Jill Stuart, Paul & Joe |
| Luxury Skincare | La Mer Crème, Clé de Peau Serum, Sisley Black Rose, Shiseido |
| Fashion (future) | Curated pieces from Paris, Tokyo, Seoul |

### Business Model
- Owner personally sources products from Paris, Tokyo, Seoul
- Customers inquire via **LINE** (primary channel — not email, not live chat)
- LINE ID placeholder: `@lamaisonarchive` (real ID TBD)
- Customer service: Monday–Sunday 10:00–22:00
- Pricing in New Taiwan Dollar (NT$)

### Future Plans
- React Native mobile app sharing component logic with this Next.js codebase

---

## Tech Stack

- **Framework:** Next.js 16.2.6 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Cormorant Garamond (serif display, `font-display`) + Jost (sans body, `font-body`) via Google Fonts
- **Deployment:** Vercel (target)

---

## Current File Structure

```
src/
  app/
    layout.tsx                    → Root layout — Navbar + Footer (single source of truth)
    page.tsx                      → Home page
    globals.css                   → CSS variables, font imports, base styles
    line/page.tsx                 → LINE 客服 inquiry page
    product/[id]/page.tsx         → Dynamic product detail
    best-sellers/page.tsx         → Best Sellers category grid
    bags/page.tsx                 → Bags category grid
    fashion/page.tsx              → Fashion category grid
    beauty/page.tsx               → Beauty/skincare category grid
    japan/page.tsx                → Japan Edit category grid
    about/page.tsx                → Brand story
    how-it-works/page.tsx         → Purchasing process explained
    payment/page.tsx              → Payment methods
    shipping/page.tsx             → Shipping info
    returns/page.tsx              → Returns policy
    authenticity/page.tsx         → Authenticity guarantee
    contact/page.tsx              → Contact info
    privacy/page.tsx              → Privacy policy

  components/                     → Presentational layer
    Navbar.tsx                    → Non-sticky header: announcement bar, text wordmark, 3-zone grid nav, gold underline hover, mobile hamburger
    Footer.tsx                    → 2-column (brand + contact) + flat policy link row + copyright bar
    HeroBanner.tsx                → Auto-rotating 3-slide hero, warm cream palette, slide dots (use client)
    ProductGrid.tsx               → Reusable grid: title, subtitle, products[], viewAll link
    ProductCard.tsx               → Card: image placeholder, brand, name, price, badge
    CategoryShowcase.tsx          → 3-card visual category grid
    BrandPhilosophy.tsx           → Dark stats block: 100% 正品 / 48H / 500+ (built, not currently used in any page)
    LineCtaBanner.tsx             → Dark warm strip: LINE inquiry CTA

  app/
    not-found.tsx                 → Custom 404: logo + Chinese copy + back to home
    icon.png                      → Favicon (auto-detected by Next.js)

  data/
    products.ts                   → Static product data arrays:
                                    bestSellers (8 products)
                                    japanEdit (4 products)
                                    bags (8 products)
                                    beauty (8 products)
                                    fashion (4 products)
                                    allProducts (combined, for product/[id] lookup)
```

### Home Page Composition Order (`page.tsx`)
```
HeroBanner
  → ProductGrid (Best Sellers / 本季熱銷)
  → CategoryShowcase
  → ProductGrid (Japan Edit / 日本精選)
  → LineCtaBanner
```

### Navigation Structure
| Label | Route | Purpose |
|---|---|---|
| 熱銷 | /best-sellers | Best sellers / hot items |
| 精品包款 | /bags | Bags category |
| 服飾 | /fashion | Fashion/clothing |
| 美妝保養 | /beauty | Skincare & beauty |
| 日本選品 | /japan | Japan trending edit |
| 關於我們 | /about | Brand story |
| LINE 客服 | /line | LINE inquiry page (header button only) |

---

## Knowledge References

All research is stored in memory files. Read these before making decisions in the relevant domain.

### 1. Color Psychology & Luxury Palette
**File:** `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/color_psychology.md`

Key rules:
- Site palette: `#1a1a1a` anchor + `#c9a96e` gold accent + `#fafaf8` warm white = Chanel/Hermès formula. **Do not change.**
- 60-30-10 rule: 60% warm white, 30% near-black, 10% gold
- CTAs: dark anchor + gold outlined button = correct luxury standard
- Never use: bright green (LINE brand color breaks luxury spell), bright red, neon, multiple metallics
- Gold should be ≤ 15% visual weight — used sparingly = high perceived luxury

### 2. Project Goal & Brand
**File:** `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/project_goal.md`

Key rules:
- Audience: women 25–40, luxury-minded, Chinese-speaking (Traditional Chinese UI)
- Brand voice: refined, warm, trustworthy — not flashy, not discount-retail
- LINE is primary customer inquiry channel (not email, not live chat)
- LINE ID placeholder: `@lamaisonarchive` (user will provide real ID later)

### 3. Reference Site Analysis
**File:** `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/project_reference_site.md`

Key rules:
- Inspired by aaronkr.co design language: minimal, editorial, dark + metallic
- Editorial typography: serif display (Cormorant Garamond) + sans body (Jost)
- High whitespace, slow reveals, restrained color use

### 4. Website Structure & Engineering Logic
**File:** `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/website_structure.md`

Key rules:
- **IA before navigation**: structure is topical + task-focused, max 2 levels before action
- **Layout rule**: Navbar + Footer live ONLY in `app/layout.tsx` — never add to page.tsx
- **Rendering defaults**: SSG for product category pages, ISR (revalidate:3600) for product detail, Server Components by default — only add `"use client"` when state/events needed
- **Data fetching**: always `Promise.all([...])` for parallel fetches, never sequential awaits
- **PDD layering**: components/ = Presentation, lib/ = Domain, data/ = Data — no cross-layer imports
- **Performance budget**: hero image < 200KB, critical JS < 170KB gzipped, LCP < 2.5s
- **Security**: no user input interpolated into queries; Content Security Policy headers in next.config.ts
- **12-Factor**: secrets in .env.local (never committed), stateless server processes

---

## Critical Technical Notes

### CSS Import Order (globals.css)
Google Fonts `@import url(...)` MUST come before `@import "tailwindcss"`. Tailwind v4 PostCSS injects CSS before the Google Fonts import if it comes after, breaking fonts. Order:
```css
@import url('https://fonts.googleapis.com/...');  /* FIRST */
@import "tailwindcss";                             /* SECOND */
```

### Tailwind v4 Border Opacity
Tailwind v4 does not parse `border-[#color]/opacity` shorthand cleanly. Use inline styles for semi-transparent borders:
```tsx
style={{ borderTop: "1px solid #c9a96e33" }}
```

### LineCtaBanner Visual Separation
LineCtaBanner (`#1c1a17`) sits between two dark sections. Thin gold borders via inline style prevent visual merging:
```tsx
style={{ borderTop: "1px solid #c9a96e33", borderBottom: "1px solid #c9a96e33" }}
```

### next.config.ts
Turbopack root must be set to silence monorepo workspace warning:
```ts
experimental: { turbo: { root: __dirname } }
```
