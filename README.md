# Fashion Hub

A fashion & mobile accessories storefront built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS.

## Features

- "Antique Luxury" theme (deep wine + antique gold, 3D bevel buttons and floating cards)
- 57 products across 9 categories, most with real supplier photos
- Product detail modal with variant selection (size, wattage, cable length, phone model, colour)
- Cart & wishlist persisted in `localStorage`
- Checkout with a 10% advance payment via Safepay (Cards + EasyPaisa), remaining balance due on delivery
- **AI Shopping Assistant** — a chat widget (powered by Claude) that recommends real products from the catalog based on what the customer asks for
- SEO metadata, Open Graph tags, `robots.txt` and `sitemap.xml`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SITE_URL` — your real domain once deployed
- `SAFEPAY_API_KEY`, `SAFEPAY_V1_SECRET`, `SAFEPAY_WEBHOOK_SECRET`, `SAFEPAY_ENVIRONMENT` — from your Safepay dashboard
- `ANTHROPIC_API_KEY` — from console.anthropic.com, powers the AI Shopping Assistant

## Before going live — checklist

- [ ] **Safepay account**: complete Safepay's merchant verification and switch to production keys.
- [ ] **ANTHROPIC_API_KEY**: add a real key so the AI assistant works (it shows a friendly error if missing, but won't respond without one).
- [ ] **WhatsApp number**: `app/lib/order.ts` sends orders to a hardcoded number. Confirm this is the correct live business number.
- [ ] **Remaining product photos**: 9 products (generic covers, tripod, mic, gimbal, mic stand, power bank, undergarments/nighty) still use elegant placeholder cards, not real photos.
- [ ] **Site URL**: set `NEXT_PUBLIC_SITE_URL` to your real domain on your hosting platform.

## Tech Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Safepay (payments), Claude Sonnet 5 (AI assistant).
