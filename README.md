# Atelier Rail — Interactive 3D Clothing Rail Storefront

An editorial apparel e-commerce storefront built around a physics-driven **3D interactive clothing rail** (`ClothingRailHero`). Shoppers can brush along the rail, slide hangers sideways, lift any garment to spin it front-to-back, pick a size directly inside the 3D inspection view, and complete a full frontend shopping & checkout flow.

---

## Key Features

### Tactile 3D Clothing Rail Hero
- **Spring-damper physics**: Real-time `requestAnimationFrame` simulation for horizontal slide, Y-axis rotation (`-70°` rest angle to `0°` front), hanger pendulum swing, and hang-tag inertia with `prefers-reduced-motion` support.
- **3D Lift & Spin Inspection Modal**: Click any garment on the rail to lift it into a portal dialog, drag horizontally to spin front-to-back, toggle sizes (`XS`–`XL`), save to wishlist, or add straight to the bag.
- **Interactive Controls**: Filter the rail by category (`All`, `Tees`, `Knitwear`, `Shirts`, `Hoodies`), switch hanger styles (`None`, `Wood`, `Matte`), and toggle autoplay.
- **Responsive Rail / Carousel Switch**: Automatically adapts from wide horizontal rail mode to touch-swipe carousel mode with pagination dots on smaller screens.

### End-to-End Shopping Experience
- **Shoppable Collection Grid**: Category & fabric-weight filters (`240+ gsm Jersey`, `400 gsm Fleece`, `Knit & Slub`), price/rating sorting, front/back hover image reveal, and 1-click hover quick-add size bars.
- **Product Detail Modal**: Front, back, and side-profile views, expandable chest/length/shoulder size guide table, fabric composition, and garment care instructions.
- **Curated 3-Piece Uniform Capsules**: Multi-piece lookbook edits (*The Studio Uniform*, *Textured Layers*, *Weekend Edit*) with 1-click full-look add-to-bag.
- **Atelier Bespoke Dye Lab**: Preview 6 procedural vector garment silhouettes (`tee`, `knit`, `hoodie`, `shirt`, `jacket`, `coat`) in custom pigment swatches with cedar wood or matte hangers.
- **Slide-Over Bag & Wishlist Drawers**: Persistent `localStorage` cart & wishlist state, `$150` complimentary express shipping progress meter, quantity steppers, and promo code support.
- **Command Search (`⌘K` / `Ctrl+K`)**: Instant search modal across garment titles, categories, fabric weights, and colors.
- **Multi-Step Checkout Flow**: Interactive Address → Delivery Speed → Payment → Order Confirmation flow with generated order reference IDs.
- **Light & Dark Theme**: Seamless light gallery paper and dark charcoal studio themes.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (`@theme inline` design tokens) + `tw-animate-css`
- **Architecture**: shadcn/ui conventions (`components.json`, `@/components/ui`, `@/lib/utils`)
- **Icons**: Lucide React (`lucide-react`)

---

## Project Structure

```text
├── app/
│   ├── globals.css                 # Tailwind v4 theme variables (light & dark)
│   ├── layout.tsx                  # Root layout & StoreProvider wrapper
│   └── page.tsx                    # Main storefront composition
├── components/
│   ├── demo.tsx                    # Standalone ClothingRailHero demo
│   ├── store/
│   │   ├── brand-logo.tsx          # Custom Atelier Rail hanger monogram & wordmark
│   │   ├── navbar.tsx              # Announcement bar, nav links, search & bag triggers
│   │   ├── hero-section.tsx        # Rail hero with filters & shoppable 3D modal bar
│   │   ├── catalog-section.tsx     # Filterable grid with quick-add size bars
│   │   ├── lookbook-section.tsx    # 3-piece capsules & Bespoke Dye Lab
│   │   ├── craft-section.tsx       # Material specs & customer reviews
│   │   ├── product-detail-modal.tsx# Full specs, gallery & size guide modal
│   │   ├── cart-drawer.tsx         # Slide-over shopping bag & promo codes
│   │   ├── wishlist-drawer.tsx     # Saved items drawer
│   │   ├── search-modal.tsx        # ⌘K / Ctrl+K instant search
│   │   ├── checkout-modal.tsx      # 3-step checkout + confirmation receipt
│   │   ├── store-context.tsx       # Cart, wishlist, promo, theme & toast state
│   │   ├── toast-viewport.tsx      # Non-blocking action notifications
│   │   └── footer.tsx              # Newsletter dispatch & studio links
│   └── ui/
│       └── product-rail-gallery.tsx# Core ClothingRailHero physics & 3D modal component
└── lib/
    ├── catalog.ts                  # Product catalog, capsules & size guide data
    └── utils.ts                    # clsx + tailwind-merge utility
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npx tsc --noEmit
npm run build
npm start
```

---

## Interactive Tips & Promo Codes

- **Search Shortcut**: Press `⌘K` (macOS) or `Ctrl+K` (Windows/Linux) anywhere to open garment search.
- **Rail Keyboard Navigation**: Focus a garment on the rail and use `ArrowLeft`, `ArrowRight`, `Home`, `End`, and `Enter` / `Space` to inspect; use `Escape` to return it to the rail.
- **Demo Promo Codes** (in the Shopping Bag drawer):
  - `RAIL15` — 15% off your order
  - `ATELIER10` — $10 off your order
