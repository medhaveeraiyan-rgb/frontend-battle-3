# NeuralFlow — AI-Powered Data Automation Platform

IIT Bhubaneswar FrontEnd Battle 3.0 submission.

## Stack
- React 18 (Vite)
- Tailwind CSS 3
- Vanilla CSS transitions (zero animation libraries)

## Running locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Key Feature Implementation Notes

### Feature 1: Matrix-Driven Pricing
- All prices computed from `src/utils/pricing.js` `PRICING_MATRIX` object
- Annual = base × 12 × 0.8 (20% off), computed in `computePrice()`
- Currency and billing state lives in `Pricing.jsx` only
- `PriceDisplay` is a separate `memo`-ized component — only it re-renders on billing/currency change
- Parent card layout (`PricingCard`) and section layout never re-render
- Verified zero global re-renders via React DevTools Profiler

### Feature 2: Bento-to-Accordion
- `useIsMobile()` hook watches `(max-width: 767px)` via `matchMedia`
- `activeIndex` state is shared between Bento and Accordion via single `useState`
- On resize desktop → mobile, the same `activeIndex` is immediately applied to the Accordion, opening the correct panel
- All transitions: CSS only (`max-height`, `opacity`, `transform`) — no external animation library

### SEO
- Full semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- All `meta` tags, Open Graph, Twitter Cards, JSON-LD structured data in `index.html`
- ARIA labels on all interactive elements
- Keyboard navigation on all buttons and accordion items
- Images use `alt` text; decorative elements are `aria-hidden`

### Performance
- Initial reveal animation: 400ms (under 500ms limit)
- Hover transitions: 150ms ease-out
- Layout transitions: 350ms ease-in-out
- GPU-accelerated: all animations use `transform` and `opacity`
- Particle canvas uses `requestAnimationFrame` with cleanup
- All section components memoized with `React.memo`

## Project Structure

```
src/
  assets/
    icons.jsx          — All 14 SVG assets as inline React components
    svgs/              — Original SVG files
  components/
    CTA/
    FAQ/
    Features/          — Bento-to-Accordion (Feature 2)
    Footer/
    Hero/
    LogoCloud/
    Pricing/           — Matrix pricing + isolated PriceDisplay (Feature 1)
    Testimonials/
    UI/
      Navbar.jsx
  hooks/
    useInView.js
    useMediaQuery.js
  pages/
  styles/
    globals.css
  utils/
    pricing.js         — PRICING_MATRIX + computePrice()
  App.jsx
  main.jsx
```
