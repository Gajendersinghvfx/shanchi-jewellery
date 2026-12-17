# Project memory

## Product intent & audience

- SHANCHI JEWELLERY — premium Indian jewellery e-commerce site (Vite + React, Tailwind, JSX, lucide-react).
- Tagline: "Elegance That Lasts Forever."
- Inspired by Tanishq/international luxury jewellery shopping experiences, without copying their branding/layouts.
- Audience: luxury Indian jewellery shoppers, especially bridal; expects premium, cinematic shopping experience.
- Homepage built with: header/nav, hero, Shop by Category (Necklaces, Earrings, Rings, Bangles, Pearls, Mangalsutra), Bestsellers, Exclusive Bridal Collection, New Arrivals, Craftsmanship story, testimonials, footer with newsletter + boutique contact.

## Brand personality & voice

- Timeless Indian craftsmanship + modern elegance; sophisticated, refined, luxurious.
- Elegant spaced typography; SHANCHI prominent, JEWELLERY smaller underneath in wordmark logo.
- Editorial, heritage-focused storytelling (artisans, hallmarking, ethical sourcing).

## Visual design & UX direction

- Palette: champagne gold, ivory white, deep burgundy, warm beige, soft black. Burgundy/black used for dark editorial sections (bridal).
- Serif/elegant display typography with shimmering gold headline accents; spaced-out lettering for brand elements.
- Interactions: scroll-triggered fade-ins, hero slow-zoom image effect, hover zoom/reveal on category tiles, hover slide "View Details" on product cards, wishlist hearts, rupee (₹) pricing with ratings.
- Header: announcement bar, transparent → solid ivory on scroll, mobile slide-in menu.
- Fully responsive; images via luxury jewellery photography.

## Decisions, constraints & rationale

- Stay within default stack (Tailwind, lucide-react) per `.bolt/prompt`; no extra UI/icon packages.
- Use `@/` path alias for imports.
- Original branding/layout; no copying Tanishq assets.

## Open questions & assumptions

- User message cut off after "Customer" (testimonials) — possible intended additions: contact section, working cart, other pages (product detail, collections, checkout).
- No backend/cart/auth yet; prices, products, and testimonials are placeholder content.