# La Maison Archive

Luxury 代購 (personal shopping) website for women aged 25–40 in Taiwan. Curated goods sourced directly from Paris, Tokyo, and Seoul — Dior, Celine, Miu Miu, La Mer, and more.

---

## Tech Stack

| Tool | Version |
|---|---|
| Next.js (App Router) | 16.2.6 |
| React | 19.2.4 |
| TypeScript | 5.x |
| Tailwind CSS | v4 |
| Fonts | Cormorant Garamond (display) + Jost (body) |
| Deployment | Vercel |

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
src/
  app/
    layout.tsx                 → Root layout — Navbar + Footer (single source)
    page.tsx                   → Home page
    globals.css                → Font imports, CSS variables, base styles
    not-found.tsx              → Custom 404 page
    icon.png                   → Auto-detected favicon
    about/page.tsx             → Brand story
    best-sellers/page.tsx      → Best Sellers grid
    bags/page.tsx              → Bags category grid
    beauty/page.tsx            → Skincare & beauty grid
    fashion/page.tsx           → Fashion grid
    japan/page.tsx             → Japan Edit grid
    product/[id]/page.tsx      → Dynamic product detail
    line/page.tsx              → LINE 客服 inquiry page
    how-it-works/page.tsx      → Purchasing process
    payment/page.tsx           → Payment methods
    shipping/page.tsx          → Shipping info
    returns/page.tsx           → Returns policy
    authenticity/page.tsx      → Authenticity guarantee
    contact/page.tsx           → Contact info
    privacy/page.tsx           → Privacy policy

  components/
    Navbar.tsx                 → Announcement bar + 3-zone wordmark nav + mobile menu
    Footer.tsx                 → 2-column brand/contact + policy row + copyright
    HeroBanner.tsx             → Auto-rotating 3-slide hero (warm cream palette)
    ProductGrid.tsx            → Reusable grid: title, subtitle, products[], viewAll link
    ProductCard.tsx            → Card: brand, name, price, badge
    CategoryShowcase.tsx       → 3-card visual category grid
    LineCtaBanner.tsx          → LINE inquiry CTA strip
    BrandPhilosophy.tsx        → Stats block: 100% 正品 / 48H / 500+ (available, unused)

  data/
    products.ts                → Static product arrays:
                                 bestSellers (8), japanEdit (4),
                                 bags (8), beauty (8), fashion (4),
                                 allProducts (combined lookup)
```

### Home Page Composition

```
HeroBanner
ProductGrid — Best Sellers / 本季熱銷
CategoryShowcase
ProductGrid — Japan Edit / 日本精選
LineCtaBanner
```

### Navigation

| Label | Route |
|---|---|
| 熱銷 | /best-sellers |
| 精品包款 | /bags |
| 服飾 | /fashion |
| 美妝保養 | /beauty |
| 日本選品 | /japan |
| 關於我們 | /about |
| LINE 客服 | /line |

---

## Brand & Design

- **Palette:** `#1a1a1a` near-black + `#c9a96e` warm gold + `#fafaf8` cream — Chanel/Hermès formula
- **Typography:** Cormorant Garamond (serif display) + Jost (sans body)
- **Voice:** Refined, warm, trustworthy — editorial luxury, not discount retail
- **Customer channel:** LINE (primary — not email, not live chat)

---

## Scripts

```bash
npm run dev      # Development server (Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```
