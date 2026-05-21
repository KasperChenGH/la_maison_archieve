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
public/
  images/
    logo.png                      → Brand logo (MA monogram circular emblem)
    line.webp                     → LINE icon used in footer social icons
    line.jpg                      → LINE icon fallback

src/
  app/
    layout.tsx                    → Root layout — Navbar + Footer (single source of truth)
    page.tsx                      → Home page
    globals.css                   → CSS variables, font imports, base styles
    not-found.tsx                 → Custom 404: logo + Chinese copy + back to home
    icon.png                      → Favicon (auto-detected by Next.js)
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
    contact/page.tsx              → Contact info (heading: 聯絡客服)
    privacy/page.tsx              → Privacy policy
    login/page.tsx                → 登入/註冊 tabbed page — email/password fields, confirm password, forgot password link, LINE CTA escape hatch. UI complete; form handlers have TODO stubs pointing to docs/backend-skills.md Skill 4

  components/                     → Presentational layer
    Navbar.tsx                    → Non-sticky header: announcement bar, text wordmark, 3-zone grid nav, gold underline hover, LINE 客服 (gold border) + 登入/註冊 (dark border) buttons, mobile hamburger
    Footer.tsx                    → 3-column grid (brand + 服務資訊 + 聯絡我們), gold bg rgb(185,154,111), dark text, Instagram + LINE SVG icons
    HeroBanner.tsx                → Auto-rotating 3-slide hero, warm cream palette, slide dots (use client)
    ProductGrid.tsx               → Reusable grid: title, subtitle, products[], viewAll link
    ProductCard.tsx               → Card: imageUrl with object-contain, or brand initials placeholder; brand, name, price, badge
    CategoryShowcase.tsx          → 3-card visual category grid
    BrandPhilosophy.tsx           → Stats block: 100% 正品 / 48H / 500+ (built, not currently used in any page)
    LineCtaBanner.tsx             → LINE inquiry CTA strip, cream bg #f5f0e8, gold bordered button

  data/
    products.ts                   → Static product data arrays:
                                    bestSellers (8 products)
                                    japanEdit (4 products)
                                    bags (8 products)
                                    beauty (9 products — Elegance face powder first, with imageUrl)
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

### Memory Files (persistent facts — read for context and decisions)

| File | Contents |
|---|---|
| `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/color_psychology.md` | Luxury palette rules, 60-30-10, CTA standards |
| `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/project_goal.md` | Brand identity, audience, business model |
| `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/project_reference_site.md` | aaronkr.co design language analysis |
| `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/website_structure.md` | IA, routing, rendering, PDD layering, performance, security |
| `~/.claude/projects/C--Users-kasper-Desktop-La-Maison-Archive/memory/backend_reference.md` | Auth/DB/deployment patterns from working reference project |

### Key Rules (most critical — apply always)
- Palette: `#1a1a1a` + `#c9a96e` + `#fafaf8`. Footer: `rgb(185,154,111)` gold. **Do not change core palette.**
- Navbar + Footer live ONLY in `app/layout.tsx` — never duplicate in page.tsx
- LINE is primary customer channel — never suggest email or live chat as primary
- Server Components by default — only `"use client"` when state/events needed
- `data/` = Data layer, `components/` = Presentation, `lib/` = Domain — no cross-layer imports

---

### Project Docs (technical reference — read before implementing)

| File | When to Read |
|---|---|
| `docs/backend-knowledge.md` | Before adding auth, database, admin panel, or deployment |
| `docs/backend-skills.md` | Step-by-step procedures for backend tasks — read instead of guessing |

#### `docs/backend-knowledge.md` covers:
- JWT + bcryptjs auth flow, session handling, password reset
- MongoDB Atlas setup, Mongoose User/Order/Product schemas
- Admin middleware pattern, audit logging
- Vercel (frontend) + Render (Express) deployment architecture
- CORS, environment variables, EmailJS integration

#### `docs/backend-skills.md` covers (copy-paste ready):
1. Add Express backend to project
2. Implement login + signup endpoints
3. Auth + admin middleware
4. Connect Next.js frontend to backend API
5. Deploy frontend to Vercel
6. Deploy backend to Render
7. Set up MongoDB Atlas
8. Migrate products from static file to MongoDB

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
LineCtaBanner (`#f5f0e8` cream) sits between the last product section and the gold footer. Thin gold borders via inline style prevent visual merging:
```tsx
style={{ borderTop: "1px solid #c9a96e33", borderBottom: "1px solid #c9a96e33" }}
```

### Footer Background
Footer uses `rgb(185, 154, 111)` warm gold background. All text must use dark colors — `#1a1a1a` for headings, `#2a1a00` for body/links. Never use light text on this background.

### ProductCard Images
`imageUrl` is optional on every product. When present, displays with `object-contain` to preserve full product photo without cropping. When absent, shows brand initials as a placeholder.

### next.config.ts
Turbopack root must be set to silence monorepo workspace warning:
```ts
experimental: { turbo: { root: __dirname } }
```
