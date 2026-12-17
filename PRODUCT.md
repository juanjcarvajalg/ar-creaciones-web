# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences served equally:

- Women in Venezuela buying a piece for themselves, for everyday wear or a special occasion.
- People buying a gift for someone close: partner, family member or friend.

Both usually arrive from Instagram or word of mouth, browse the collection on a phone, and expect to resolve doubts and price in a conversation rather than a checkout.

## Product Purpose

AR Creaciones is the handmade jewelry brand of Alexa Rivas in Caracas: crystal, pearl and natural-stone pieces made by hand in small series. The site exists to turn interest into an order — the landing introduces the brand and the 12-piece collection, and `pedido.html` lets a visitor assemble a selection, see price, promotion/stock status and send a WhatsApp quote request.

Success means quotes and orders sent from `pedido.html` (which arrive as WhatsApp conversations), plus new clients captured through WhatsApp and Instagram.

## Positioning

Author jewelry made piece by piece in Caracas in minimal quantities — "no hay dos iguales" — combining crystals, pearls, natural stones and gold-filled / gold-plated details. A mass-market accessory brand could not truthfully copy the made-in-small-series, one-of-a-kind mechanism.

## Operating Context

- Discovery and daily selling happen on Instagram (@alexarivascreaciones) and WhatsApp; the site is the always-available catalog.
- Pieces are also sold in person at design fairs and bazares in Caracas.
- Visitors compare pieces, ask about colors, gifts or custom designs, and confirm price and availability by WhatsApp.
- The owner edits texts, the 12 pieces, photos, prices and status from a local admin panel (`admin.html`) that writes `content.json` and `stock.json`; publishing is a Git push to Cloudflare Workers.
- Spanish only, mobile-first traffic (Instagram in-app browser).

## Capabilities and Constraints

- Static site: HTML + CSS + vanilla JS, no build step, no dependencies, hosted on Cloudflare Workers from GitHub.
- Two pages: `index.html` (brand landing, 12-piece gallery, lightbox, contact) and `pedido.html` (catalog with multi-select, promotion/stock status, optional message, WhatsApp quote).
- Data-driven content: `content.json` (texts, WhatsApp, the 12 pieces) and `stock.json` (`id`, price, status per piece), edited via the local panel or directly.
- No online checkout, payment or accounts: `index.html` does not publish prices or status; `pedido.html` shows each piece's price and promotion/stock status from `stock.json`; final price and availability are confirmed by WhatsApp.
- National shipping within Venezuela only; no international shipping is confirmed.
- WhatsApp: +58 414-2676856. Instagram and Facebook: @alexarivascreaciones.
- Twelve pieces today; prices and promotion/stock status live in `stock.json` and change over time.
- Future work should keep adding ways to attract clients and sell through WhatsApp and Instagram.
- Current catalog data is for testing: prices, statuses, names, descriptions and materials of the 12 pieces in `content.json` and `stock.json` are placeholder values and must be updated before production launch.

## Brand Commitments

- Name: AR Creaciones; designer Alexa Rivas; handle @alexarivascreaciones.
- Voice: warm, personal and first-person ("Cuéntame qué buscas"), feminine and confident ("La bisutería no tiene que ser discreta para ser elegante").
- Identity: heart + clover logo family, handmade and small-series personality.
- Spanish-language copy throughout.

## Evidence on Hand

- Real photos of all 12 pieces (`assets/fotos/pieza-01.jpg` … `pieza-12.jpg`), plus hero and fair-stand photos.
- Logo files (full, light, mark) in WebP; OG image 1200×630; favicon.
- `README.md` with architecture, editing workflow, deployment and version history.
- `content.json` / `stock.json` drive the site's copy and catalog data (currently test values, see Capabilities and Constraints).
- Absent: testimonials, press, case studies, sales metrics, international shipping evidence. Do not fabricate them.

## Product Principles

1. The conversation is the checkout: every path should end in a real WhatsApp or Instagram message, with price and availability confirmed personally.
2. The pieces are the proof: real photos and honest material descriptions carry the brand; never invent pieces, materials or claims.
3. Handmade in small series is the differentiator: preserve the "no hay dos iguales" truth in copy and catalog behavior.
4. Easy for the owner to run: content, photos, prices and status stay editable from the local panel without touching code.
5. Mobile-first and Spanish, for a visitor arriving from Instagram.

## Accessibility & Inclusion

Existing commitments to maintain: skip link, visible focus, keyboard-operable mobile menu and lightbox, and reduced-motion support.
